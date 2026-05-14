from rest_framework import generics, status, filters
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import get_user_model, authenticate
from django.utils import timezone
from datetime import timedelta
import uuid
import razorpay
from django.conf import settings

from .models import Product, Category, Address, Order, OrderItem, ContactMessage, NewsletterSubscriber, Wishlist
from .serializers import (
    RegisterSerializer, UserSerializer, ProductListSerializer, ProductDetailSerializer,
    CategorySerializer, AddressSerializer, OrderSerializer, CreateOrderSerializer,
    ContactSerializer, NewsletterSerializer, WishlistSerializer,
)

User = get_user_model()


# ─────────────────── AUTH ───────────────────

class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            refresh = RefreshToken.for_user(user)
            return Response({
                "user": UserSerializer(user).data,
                "access": str(refresh.access_token),
                "refresh": str(refresh),
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get("email")
        password = request.data.get("password")
        user = authenticate(request, email=email, password=password)
        if user:
            refresh = RefreshToken.for_user(user)
            return Response({
                "user": UserSerializer(user).data,
                "access": str(refresh.access_token),
                "refresh": str(refresh),
            })
        return Response({"error": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED)


class OTPLoginView(APIView):
    """Simulated OTP login — in production, integrate an SMS provider."""
    permission_classes = [AllowAny]

    def post(self, request):
        phone = request.data.get("phone")
        name = request.data.get("name", "")
        email = request.data.get("email", "")
        # Get or create user by phone
        try:
            user = User.objects.get(phone=phone)
        except User.DoesNotExist:
            if not email:
                return Response({"error": "User not found. Provide email to register."}, status=400)
            user = User.objects.create_user(email=email, name=name, phone=phone)
        # Return OTP sent message (in production, send real OTP via SMS)
        return Response({"message": "OTP sent", "phone": phone})


class OTPVerifyView(APIView):
    """Verify OTP and return JWT tokens."""
    permission_classes = [AllowAny]

    def post(self, request):
        phone = request.data.get("phone")
        otp = request.data.get("otp")
        # In production: validate OTP from cache/DB
        # For demo, any 6-digit code works
        if not otp or len(str(otp)) != 6:
            return Response({"error": "Invalid OTP"}, status=400)
        try:
            user = User.objects.get(phone=phone)
        except User.DoesNotExist:
            return Response({"error": "User not found"}, status=404)
        refresh = RefreshToken.for_user(user)
        return Response({
            "user": UserSerializer(user).data,
            "access": str(refresh.access_token),
            "refresh": str(refresh),
        })


class ProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user


# ─────────────────── PRODUCTS ───────────────────

class ProductListView(generics.ListAPIView):
    serializer_class = ProductListSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["name", "description", "category__name"]
    ordering_fields = ["price", "created_at"]

    def get_queryset(self):
        qs = Product.objects.filter(in_stock=True)
        gender = self.request.query_params.get("gender")
        category = self.request.query_params.get("category")
        style = self.request.query_params.get("style")
        price_min = self.request.query_params.get("price_min")
        price_max = self.request.query_params.get("price_max")
        is_new = self.request.query_params.get("is_new")
        is_bestseller = self.request.query_params.get("is_bestseller")

        if gender:
            qs = qs.filter(gender=gender)
        if category:
            qs = qs.filter(category__slug=category)
        if style:
            qs = qs.filter(styles__contains=style)
        if price_min:
            qs = qs.filter(price__gte=price_min)
        if price_max:
            qs = qs.filter(price__lte=price_max)
        if is_new:
            qs = qs.filter(is_new=True)
        if is_bestseller:
            qs = qs.filter(is_bestseller=True)

        return qs.select_related("category")


class ProductDetailView(generics.RetrieveAPIView):
    serializer_class = ProductDetailSerializer
    permission_classes = [AllowAny]
    queryset = Product.objects.all()
    lookup_field = "slug"


class CategoryListView(generics.ListAPIView):
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]
    queryset = Category.objects.all()


# ─────────────────── ADDRESSES ───────────────────

class AddressListCreateView(generics.ListCreateAPIView):
    serializer_class = AddressSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Address.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class AddressDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = AddressSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Address.objects.filter(user=self.request.user)


# ─────────────────── ORDERS ───────────────────

class OrderListView(generics.ListAPIView):
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).prefetch_related("items")


class CreateOrderView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = CreateOrderSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=400)

        data = serializer.validated_data
        items_data = data["items"]
        payment_method = data["payment_method"]
        is_online_payment = payment_method in ["upi", "card"]

        if is_online_payment and not settings.RAZORPAY_CONFIGURED:
            return Response(
                {"error": "Razorpay is not configured on the server."},
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        # Calculate totals
        subtotal = sum(
            float(item.get("price", 0)) * int(item.get("quantity", 1))
            for item in items_data
        )
        delivery = 0 if subtotal >= 999 else 99
        total = subtotal + delivery

        # Resolve address
        address_snapshot = {}
        address_obj = None
        if data.get("address_id") and request.user.is_authenticated:
            try:
                address_obj = Address.objects.get(id=data["address_id"], user=request.user)
                address_snapshot = AddressSerializer(address_obj).data
            except Address.DoesNotExist:
                return Response({"error": "Address not found"}, status=404)
        elif data.get("address"):
            address_snapshot = data["address"]

        order_id_internal = f"ORD{uuid.uuid4().hex[:10].upper()}"
        razorpay_order_id = None

        if is_online_payment:
            try:
                client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))
                razorpay_order = client.order.create({
                    "amount": int(total * 100),
                    "currency": "INR",
                    "receipt": order_id_internal,
                    "payment_capture": "1"
                })
                razorpay_order_id = razorpay_order["id"]
            except Exception as e:
                return Response(
                    {"error": "Unable to initiate Razorpay payment.", "detail": str(e)},
                    status=status.HTTP_502_BAD_GATEWAY,
                )

        # Create internal order
        order = Order.objects.create(
            user=request.user if request.user.is_authenticated else None,
            order_id=order_id_internal,
            address=address_obj,
            address_snapshot=address_snapshot,
            subtotal=subtotal,
            delivery_charge=delivery,
            total=total,
            payment_method=payment_method,
            status="processing",
            razorpay_order_id=razorpay_order_id,
            expected_delivery=(timezone.now() + timedelta(days=7)).date(),
        )

        # Create order items
        for item_data in items_data:
            product_id = item_data.get("product_id")
            product = None
            product_name = item_data.get("name", "")
            product_image_url = item_data.get("image", "")
            if product_id:
                try:
                    product = Product.objects.get(id=product_id)
                    product_name = product.name
                    product_image_url = product.image_url
                except Product.DoesNotExist:
                    pass

            OrderItem.objects.create(
                order=order,
                product=product,
                product_name=product_name,
                product_image_url=product_image_url,
                price=item_data.get("price", 0),
                quantity=item_data.get("quantity", 1),
                size=item_data.get("size", ""),
                color=item_data.get("color", ""),
            )

        payload = OrderSerializer(order).data
        if is_online_payment:
            payload["razorpay_key_id"] = settings.RAZORPAY_KEY_ID
        return Response(payload, status=status.HTTP_201_CREATED)


class VerifyPaymentView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        if not settings.RAZORPAY_CONFIGURED:
            return Response(
                {"error": "Razorpay is not configured on the server."},
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        razorpay_order_id = request.data.get("razorpay_order_id")
        razorpay_payment_id = request.data.get("razorpay_payment_id")
        razorpay_signature = request.data.get("razorpay_signature")
        internal_order_id = request.data.get("internal_order_id")

        if not all([razorpay_order_id, razorpay_payment_id, razorpay_signature, internal_order_id]):
            return Response({"error": "Missing parameters"}, status=400)

        # Verify signature
        client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))
        try:
            client.utility.verify_payment_signature({
                "razorpay_order_id": razorpay_order_id,
                "razorpay_payment_id": razorpay_payment_id,
                "razorpay_signature": razorpay_signature
            })
            # Verified
            order = Order.objects.get(order_id=internal_order_id)
            order.razorpay_payment_id = razorpay_payment_id
            order.razorpay_signature = razorpay_signature
            order.is_paid = True
            order.status = "processing"
            order.save()
            return Response({"status": "Payment verified", "order": OrderSerializer(order).data})
        except razorpay.errors.SignatureVerificationError:
            return Response({"error": "Invalid signature"}, status=400)
        except Order.DoesNotExist:
            return Response({"error": "Order not found"}, status=404)
        except Exception as e:
            return Response({"error": str(e)}, status=500)


class OrderDetailView(generics.RetrieveAPIView):
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]
    lookup_field = "order_id"

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user)


# ─────────────────── CONTACT ───────────────────

class ContactView(generics.CreateAPIView):
    serializer_class = ContactSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({"message": "Message received. We'll be in touch soon!"}, status=201)


# ─────────────────── NEWSLETTER ───────────────────

class NewsletterView(generics.CreateAPIView):
    serializer_class = NewsletterSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        email = request.data.get("email")
        _, created = NewsletterSubscriber.objects.get_or_create(email=email)
        msg = "Subscribed!" if created else "Already subscribed."
        return Response({"message": msg})


# ─────────────────── WISHLIST ───────────────────

class WishlistView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        items = Wishlist.objects.filter(user=request.user).select_related("product")
        return Response(WishlistSerializer(items, many=True).data)

    def post(self, request):
        product_id = request.data.get("product_id")
        try:
            product = Product.objects.get(id=product_id)
        except Product.DoesNotExist:
            return Response({"error": "Product not found"}, status=404)

        item, created = Wishlist.objects.get_or_create(user=request.user, product=product)
        if not created:
            item.delete()
            return Response({"action": "removed"})
        return Response({"action": "added"})
