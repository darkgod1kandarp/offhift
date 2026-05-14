from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from . import views

urlpatterns = [
    # ── Auth ──
    path("auth/register/", views.RegisterView.as_view(), name="register"),
    path("auth/login/", views.LoginView.as_view(), name="login"),
    path("auth/otp/send/", views.OTPLoginView.as_view(), name="otp-send"),
    path("auth/otp/verify/", views.OTPVerifyView.as_view(), name="otp-verify"),
    path("auth/token/refresh/", TokenRefreshView.as_view(), name="token-refresh"),
    path("auth/profile/", views.ProfileView.as_view(), name="profile"),

    # ── Products ──
    path("products/", views.ProductListView.as_view(), name="product-list"),
    path("products/<slug:slug>/", views.ProductDetailView.as_view(), name="product-detail"),
    path("categories/", views.CategoryListView.as_view(), name="category-list"),

    # ── Addresses ──
    path("addresses/", views.AddressListCreateView.as_view(), name="address-list"),
    path("addresses/<int:pk>/", views.AddressDetailView.as_view(), name="address-detail"),

    # ── Orders ──
    path("orders/", views.OrderListView.as_view(), name="order-list"),
    path("orders/create/", views.CreateOrderView.as_view(), name="order-create"),
    path("orders/verify-payment/", views.VerifyPaymentView.as_view(), name="order-verify-payment"),
    path("orders/<str:order_id>/", views.OrderDetailView.as_view(), name="order-detail"),

    # ── Contact & Newsletter ──
    path("contact/", views.ContactView.as_view(), name="contact"),
    path("newsletter/", views.NewsletterView.as_view(), name="newsletter"),

    # ── Wishlist ──
    path("wishlist/", views.WishlistView.as_view(), name="wishlist"),
]
