"""
Management command to seed the database with Off Shift products.
Usage: python manage.py seed_products
"""
from django.core.management.base import BaseCommand
from django.utils.text import slugify
from api.models import Category, Product


CATEGORIES = [
    {"name": "T-Shirts", "slug": "t-shirts", "gender": "men"},
    {"name": "Joggers", "slug": "joggers-men", "gender": "men"},
    {"name": "Pants", "slug": "pants", "gender": "men"},
    {"name": "Shorts", "slug": "shorts-men", "gender": "men"},
    {"name": "T-Shirts", "slug": "t-shirts-women", "gender": "women"},
    {"name": "Tops", "slug": "tops", "gender": "women"},
    {"name": "Dress", "slug": "dress", "gender": "women"},
    {"name": "Rompers", "slug": "rompers", "gender": "women"},
    {"name": "Beach Wear", "slug": "beach-wear", "gender": "women"},
    {"name": "Joggers", "slug": "joggers-women", "gender": "women"},
    {"name": "Shorts", "slug": "shorts-women", "gender": "women"},
    {"name": "Skirts", "slug": "skirts", "gender": "women"},
]

PRODUCTS = [
    {"name": "Classic White Crew Neck", "price": 599, "original_price": 999, "gender": "men", "category_slug": "t-shirts", "styles": ["daily", "casual"], "sizes": ["XS","S","M","L","XL","XXL"], "colors": ["White","Black","Navy"], "image_url": "https://picsum.photos/seed/mts001/400/500", "is_bestseller": True},
    {"name": "Graphic Print Street Tee", "price": 799, "original_price": 1299, "gender": "men", "category_slug": "t-shirts", "styles": ["street","casual"], "sizes": ["S","M","L","XL"], "colors": ["Black","Olive"], "image_url": "https://picsum.photos/seed/mts002/400/500", "is_new": True},
    {"name": "Polo Collar Tee", "price": 899, "original_price": 1499, "gender": "men", "category_slug": "t-shirts", "styles": ["daily","casual"], "sizes": ["S","M","L","XL","XXL"], "colors": ["Navy","Maroon","Forest Green"], "image_url": "https://picsum.photos/seed/mts003/400/500"},
    {"name": "Classic Jogger Pants", "price": 1299, "original_price": 2199, "gender": "men", "category_slug": "joggers-men", "styles": ["daily","casual"], "sizes": ["S","M","L","XL","XXL"], "colors": ["Black","Charcoal","Navy"], "image_url": "https://picsum.photos/seed/mjg001/400/500", "is_bestseller": True},
    {"name": "Street Style Cargo Jogger", "price": 1799, "original_price": 2999, "gender": "men", "category_slug": "joggers-men", "styles": ["street"], "sizes": ["S","M","L","XL"], "colors": ["Olive","Khaki","Black"], "image_url": "https://picsum.photos/seed/mjg002/400/500", "is_new": True},
    {"name": "Slim Fit Chino", "price": 1999, "original_price": 3499, "gender": "men", "category_slug": "pants", "styles": ["daily","casual"], "sizes": ["28","30","32","34","36"], "colors": ["Beige","Navy","Olive"], "image_url": "https://picsum.photos/seed/mpt001/400/500", "is_bestseller": True},
    {"name": "Board Shorts", "price": 799, "original_price": 1399, "gender": "men", "category_slug": "shorts-men", "styles": ["vacation"], "sizes": ["S","M","L","XL"], "colors": ["Tropical Print","Solid Blue","Solid Black"], "image_url": "https://picsum.photos/seed/msh001/400/500"},
    {"name": "Everyday Chino Shorts", "price": 999, "original_price": 1699, "gender": "men", "category_slug": "shorts-men", "styles": ["daily","casual"], "sizes": ["28","30","32","34"], "colors": ["Khaki","Navy","Olive"], "image_url": "https://picsum.photos/seed/msh002/400/500", "is_bestseller": True},
    {"name": "Crop Graphic Tee", "price": 649, "original_price": 1099, "gender": "women", "category_slug": "t-shirts-women", "styles": ["street","casual"], "sizes": ["XS","S","M","L","XL"], "colors": ["White","Black","Pink"], "image_url": "https://picsum.photos/seed/wts001/400/500", "is_bestseller": True},
    {"name": "Oversized Fit Tee", "price": 749, "original_price": 1199, "gender": "women", "category_slug": "t-shirts-women", "styles": ["daily","casual"], "sizes": ["XS","S","M","L"], "colors": ["White","Lavender","Sage Green"], "image_url": "https://picsum.photos/seed/wts002/400/500"},
    {"name": "Floral Wrap Top", "price": 1099, "original_price": 1799, "gender": "women", "category_slug": "tops", "styles": ["vacation","casual"], "sizes": ["XS","S","M","L","XL"], "colors": ["Floral Pink","Floral Blue"], "image_url": "https://picsum.photos/seed/wtp001/400/500", "is_new": True},
    {"name": "Flowy Midi Dress", "price": 1999, "original_price": 3499, "gender": "women", "category_slug": "dress", "styles": ["vacation","casual"], "sizes": ["XS","S","M","L","XL"], "colors": ["Floral","Solid Blue","Earthy Orange"], "image_url": "https://picsum.photos/seed/wdr001/400/500", "is_bestseller": True},
    {"name": "Sundress with Smocking", "price": 1699, "original_price": 2799, "gender": "women", "category_slug": "dress", "styles": ["vacation"], "sizes": ["XS","S","M","L","XL"], "colors": ["Yellow","Pink","Turquoise"], "image_url": "https://picsum.photos/seed/wdr004/400/500", "is_bestseller": True},
    {"name": "High-Waist Denim Shorts", "price": 899, "original_price": 1499, "gender": "women", "category_slug": "shorts-women", "styles": ["street","casual"], "sizes": ["XS","S","M","L","XL"], "colors": ["Light Wash","Dark Wash"], "image_url": "https://picsum.photos/seed/wsh001/400/500", "is_bestseller": True},
    {"name": "Pleated Midi Skirt", "price": 1299, "original_price": 2199, "gender": "women", "category_slug": "skirts", "styles": ["daily","casual"], "sizes": ["XS","S","M","L","XL"], "colors": ["Sage","Terracotta","Black"], "image_url": "https://picsum.photos/seed/wsk001/400/500"},
]


class Command(BaseCommand):
    help = "Seed database with Off Shift products"

    def handle(self, *args, **kwargs):
        self.stdout.write("🌱 Seeding categories...")
        cat_map = {}
        for cat_data in CATEGORIES:
            cat, _ = Category.objects.get_or_create(slug=cat_data["slug"], defaults=cat_data)
            cat_map[cat_data["slug"]] = cat
            self.stdout.write(f"  ✓ {cat_data['gender']} — {cat_data['name']}")

        self.stdout.write("\n🌱 Seeding products...")
        for prod_data in PRODUCTS:
            cat_slug = prod_data.pop("category_slug")
            category = cat_map.get(cat_slug)
            slug = slugify(prod_data["name"])
            # Handle slug conflicts
            base_slug = slug
            counter = 1
            while Product.objects.filter(slug=slug).exists():
                slug = f"{base_slug}-{counter}"
                counter += 1

            prod, created = Product.objects.get_or_create(
                name=prod_data["name"],
                gender=prod_data["gender"],
                defaults={**prod_data, "slug": slug, "category": category, "description": f"Premium {prod_data['name']} from Off Shift."},
            )
            status_icon = "✓" if created else "~"
            self.stdout.write(f"  {status_icon} {prod.name}")

        self.stdout.write(self.style.SUCCESS("\n✅ Database seeded successfully!"))
