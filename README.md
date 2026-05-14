# Off Shift — Full-Stack Fashion E-Commerce

Built from the Figma design: **https://www.figma.com/design/k8bTsJEEZ4viYaYcN54nnR**

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router) + TypeScript + Tailwind CSS |
| State | Zustand (cart, wishlist, auth, orders) |
| Backend | Django 4.2 + Django REST Framework |
| Auth | JWT via `djangorestframework-simplejwt` |
| Database | SQLite (dev) — swap to PostgreSQL for prod |

---

## Project Structure

```
OFShift/
├── app/                    ← Next.js App Router pages
│   ├── page.tsx            ← Home page (black, matches Figma)
│   ├── men/                ← Men's products + sub-categories
│   ├── women/              ← Women's products + sub-categories
│   ├── products/[id]/      ← Product detail page
│   ├── cart/               ← Shopping cart
│   ├── checkout/           ← Full checkout flow (login→address→payment→confirm)
│   ├── account/            ← Profile + orders + wishlist
│   ├── orders/             ← Order history
│   ├── about/              ← About Us
│   ├── contact/            ← Contact form (posts to Django API)
│   ├── faq/                ← FAQ accordion
│   ├── terms/              ← Terms & Conditions
│   ├── privacy/            ← Privacy Policy
│   ├── returns/            ← Returns, Exchange & Refund
│   ├── shipping/           ← Shipping & Tracking
│   └── gift-voucher/       ← Gift Voucher
├── components/
│   ├── Navbar.tsx          ← Black pill navbar (matches Figma)
│   ├── Footer.tsx          ← "OFF SHIFT" footer (matches Figma)
│   ├── ProductCard.tsx     ← Product card with wishlist + quick add
│   ├── ProductGrid.tsx     ← Filterable product grid
│   └── FilterSidebar.tsx   ← Filter drawer (category, style, price)
├── lib/
│   ├── types.ts            ← TypeScript interfaces
│   ├── data.ts             ← 30+ sample products
│   └── store.ts            ← Zustand stores (cart, wishlist, orders, auth)
└── backend/                ← Django REST API
    ├── api/
    │   ├── models.py       ← User, Product, Category, Order, Address, Contact, Wishlist
    │   ├── serializers.py  ← DRF serializers
    │   ├── views.py        ← All API views
    │   ├── urls.py         ← API routes
    │   └── admin.py        ← Django admin config
    └── ofshift/
        └── settings.py     ← Django settings (JWT, CORS, etc.)
```

---

## Quick Start

### Frontend (Next.js)

```bash
# From project root
npm install
npm run dev
# → http://localhost:3000
```

### Backend (Django)

```bash
cd backend
python -m venv venv
source venv/Scripts/activate   # Windows
# source venv/bin/activate     # Mac/Linux

pip install Django==4.2.11 djangorestframework==3.15.1 \
    djangorestframework-simplejwt==5.3.1 django-cors-headers==4.3.1 \
    python-decouple==3.8

python manage.py migrate
python manage.py seed_products   # Seeds categories + products
python manage.py createsuperuser # (optional) admin access
python manage.py runserver
# → http://localhost:8000
```

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register/` | — | Register user |
| POST | `/api/auth/login/` | — | Login (JWT) |
| POST | `/api/auth/otp/send/` | — | Send OTP |
| POST | `/api/auth/otp/verify/` | — | Verify OTP + get tokens |
| GET | `/api/auth/profile/` | JWT | Get/update profile |
| GET | `/api/products/` | — | List products (filterable) |
| GET | `/api/products/?gender=men` | — | Filter by gender |
| GET | `/api/products/?style=vacation` | — | Filter by style |
| GET | `/api/products/?price_min=500&price_max=1999` | — | Filter by price |
| GET | `/api/products/<slug>/` | — | Product detail |
| GET | `/api/categories/` | — | All categories |
| GET | `/api/addresses/` | JWT | User addresses |
| POST | `/api/addresses/` | JWT | Add address |
| GET | `/api/orders/` | JWT | User orders |
| POST | `/api/orders/create/` | — | Create order |
| POST | `/api/contact/` | — | Contact form |
| POST | `/api/newsletter/` | — | Newsletter subscribe |
| GET/POST | `/api/wishlist/` | JWT | Wishlist toggle |

---

## Design Fidelity

| Figma Element | Implementation |
|---|---|
| Black pill navbar | `components/Navbar.tsx` — black, `rounded-[40px]`, floating |
| White nav buttons | Cart, Search, My Account — white rounded pills |
| Home black background | `app/page.tsx` — `bg-black` |
| Product cards (black boxes) | `ProductCard.tsx` + `ProductGrid.tsx` |
| "Explore by Category" pills | `app/page.tsx` — bordered rounded pills |
| "Off Shift. Always On." marquee | CSS animation marquee in `app/page.tsx` |
| Checkout multi-step flow | `app/checkout/page.tsx` — 6 steps |
| Filter button (black, rounded) | `ProductGrid.tsx` — `bg-black rounded-[5px]` |
| Footer "OFF SHIFT" text | `Footer.tsx` — massive bold text |
| Footer link columns | ABOUT, HELP, CONSUMER POLICY, PAGES, Category, Mail Us |
| Fonts | Merriweather (headings), Inter (body), Golos Text (footer), Fraunces (about) |

---

## Admin Panel

Visit `http://localhost:8000/admin/` to manage products, orders, users, contact messages.
