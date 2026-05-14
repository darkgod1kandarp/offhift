from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import (
    Product, ProductImage, Category, Address,
    Order, OrderItem, ContactMessage, NewsletterSubscriber, Wishlist
)

User = get_user_model()


# ── Auth ──
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=False, min_length=6)

    class Meta:
        model = User
        fields = ["id", "name", "email", "phone", "password"]

    def create(self, validated_data):
        password = validated_data.pop("password", None)
        user = User(**validated_data)
        if password:
            user.set_password(password)
        user.save()
        return user


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "name", "email", "phone", "date_joined"]
        read_only_fields = ["id", "date_joined"]


# ── Product ──
class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name", "slug", "gender"]


class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = ["id", "image_url", "order"]


class ProductListSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source="category.name", read_only=True)
    discount_percent = serializers.ReadOnlyField()

    class Meta:
        model = Product
        fields = [
            "id", "name", "slug", "price", "original_price", "discount_percent",
            "gender", "category_name", "styles", "sizes", "colors",
            "image_url", "in_stock", "is_new", "is_bestseller",
        ]


class ProductDetailSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    images = ProductImageSerializer(many=True, read_only=True)
    discount_percent = serializers.ReadOnlyField()

    class Meta:
        model = Product
        fields = [
            "id", "name", "slug", "description", "price", "original_price",
            "discount_percent", "gender", "category", "styles", "sizes", "colors",
            "image_url", "images", "in_stock",
            "is_new", "is_bestseller", "created_at",
        ]


# ── Address ──
class AddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = Address
        fields = ["id", "name", "phone", "address_line", "city", "state", "pincode", "address_type", "is_default"]


# ── Order ──
class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ["id", "product", "product_name", "product_image_url", "price", "quantity", "size", "color", "item_total"]


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            "id", "order_id", "address_snapshot", "subtotal",
            "delivery_charge", "total", "payment_method", "status",
            "is_paid", "razorpay_order_id", "razorpay_payment_id",
            "placed_at", "expected_delivery", "items",
        ]


class CreateOrderSerializer(serializers.Serializer):
    address_id = serializers.IntegerField(required=False)
    address = serializers.DictField(required=False)  # For guest checkout
    payment_method = serializers.ChoiceField(choices=["upi", "card", "cod", "voucher"])
    items = serializers.ListField(child=serializers.DictField())

    def validate(self, data):
        if not data.get("address_id") and not data.get("address"):
            raise serializers.ValidationError("Either address_id or address is required.")
        if not data.get("items"):
            raise serializers.ValidationError("Order must contain at least one item.")
        return data


# ── Contact ──
class ContactSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ["id", "name", "email", "subject", "message", "created_at"]
        read_only_fields = ["id", "created_at"]


# ── Newsletter ──
class NewsletterSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsletterSubscriber
        fields = ["email"]


# ── Wishlist ──
class WishlistSerializer(serializers.ModelSerializer):
    product = ProductListSerializer(read_only=True)

    class Meta:
        model = Wishlist
        fields = ["id", "product", "added_at"]
