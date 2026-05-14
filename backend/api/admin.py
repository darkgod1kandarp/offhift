from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, Product, Category, ProductImage, Address, Order, OrderItem, ContactMessage, NewsletterSubscriber, Wishlist


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ["name", "email", "phone", "is_staff", "date_joined"]
    search_fields = ["name", "email", "phone"]
    ordering = ["-date_joined"]
    fieldsets = (
        (None, {"fields": ("email", "password")}),
        ("Personal Info", {"fields": ("name", "phone")}),
        ("Permissions", {"fields": ("is_active", "is_staff", "is_superuser")}),
    )
    add_fieldsets = (
        (None, {"classes": ("wide",), "fields": ("email", "name", "phone", "password1", "password2")}),
    )


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ["name", "gender", "category", "price", "original_price", "in_stock", "is_new", "is_bestseller"]
    list_filter = ["gender", "category", "is_new", "is_bestseller", "in_stock"]
    search_fields = ["name", "description"]
    inlines = [ProductImageInline]
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ["name", "slug", "gender"]
    prepopulated_fields = {"slug": ("name",)}


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ["product_name", "price", "quantity", "size", "color"]


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ["order_id", "user", "total", "payment_method", "status", "placed_at"]
    list_filter = ["status", "payment_method"]
    search_fields = ["order_id", "user__email", "user__name"]
    inlines = [OrderItemInline]
    readonly_fields = ["order_id", "placed_at"]


@admin.register(ContactMessage)
class ContactAdmin(admin.ModelAdmin):
    list_display = ["name", "email", "subject", "created_at", "is_resolved"]
    list_filter = ["is_resolved"]


admin.site.register(NewsletterSubscriber)
admin.site.register(Address)
admin.site.register(Wishlist)
