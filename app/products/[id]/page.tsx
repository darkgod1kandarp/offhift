"use client";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useCallback } from "react";
import { Heart, ShoppingCart, Star, Truck, RefreshCw, Shield, ChevronDown } from "lucide-react";
import { useCartStore, useWishlistStore, useProductStore } from "@/lib/store";



/* ── Accordion sections ── */
function AccordionSections({ description }: { description: string }) {
  const [open, setOpen] = useState<string | null>(null);
  const sections = [
    { id: "description", label: "Description", content: description },
    { id: "details", label: "Details", content: "Fabric: 100% Cotton · GSM: 200 · Fit: Regular · Neck: Round Neck · Sleeve: Short Sleeve · Pattern: Solid" },
    { id: "washcare", label: "Wash Care", content: "Machine wash cold with similar colours. Do not bleach. Tumble dry low. Warm iron if needed. Do not dry clean." },
    { id: "shipping", label: "Shipping", content: "Free delivery on orders above ₹999. Standard delivery in 5–7 working days. Express delivery available in select pin codes." },
  ];
  return (
    <div className="mt-12 border-t border-gray-100">
      {sections.map((s) => (
        <div key={s.id} className="border-b border-gray-100">
          <button
            onClick={() => setOpen(open === s.id ? null : s.id)}
            className="w-full flex items-center justify-between py-4 text-left"
          >
            <span className="text-sm font-medium text-black">{s.label}</span>
            <ChevronDown
              size={16}
              className={`text-gray-400 transition-transform duration-200 ${open === s.id ? "rotate-180" : ""}`}
            />
          </button>
          {open === s.id && (
            <p className="text-sm text-gray-600 leading-relaxed pb-4">{s.content}</p>
          )}
        </div>
      ))}
    </div>
  );
}

/* ── Amazon-style image zoom constants ── */
const LENS_W = 38;  // lens width  as % of image
const LENS_H = 38;  // lens height as % of image
const ZOOM = 3;   // zoom multiplier for the result panel

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const products = useProductStore((s) => s.products);
  const product = products.find((p) => p.id === id);

  const { addItem } = useCartStore();
  const { toggle, has } = useWishlistStore();

  /* ── Product UI state ── */
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [addedMsg, setAddedMsg] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  /* ── Zoom state ── */
  const [zoomActive, setZoomActive] = useState(false);
  const [lensPos, setLensPos] = useState({ x: 0, y: 0 });  // % within image
  const imgRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!imgRef.current) return;
    const { left, top, width, height } = imgRef.current.getBoundingClientRect();
    const rawX = ((e.clientX - left) / width) * 100;
    const rawY = ((e.clientY - top) / height) * 100;
    // Clamp so lens doesn't go outside the image
    const x = Math.max(LENS_W / 2, Math.min(100 - LENS_W / 2, rawX));
    const y = Math.max(LENS_H / 2, Math.min(100 - LENS_H / 2, rawY));
    setLensPos({ x, y });
  }, []);

  /* ─ background-position for the zoom result pane ─
     When lens is at x% of image width, the result should also be centred on x%.  */
  const bgX = ((lensPos.x - LENS_W / 2) / (100 - LENS_W)) * 100;
  const bgY = ((lensPos.y - LENS_H / 2) / (100 - LENS_H)) * 100;

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-4">
        <p className="text-2xl font-medium">Product not found</p>
        <Link href="/products" className="bg-black text-white px-6 py-3 rounded-sm">
          Back to Products
        </Link>
      </div>
    );
  }

  const wished = has(product.id);
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const related = products.filter((p) => p.subcategory === product.subcategory && p.id !== product.id).slice(0, 4);
  const currentImage = product.images[activeImg] || product.image;

  const handleAddToCart = () => {
    if (!product.inStock) return;
    if (!selectedSize) { setSizeError(true); return; }
    setSizeError(false);
    addItem(product, selectedSize, qty);
    setAddedMsg(true);
    setTimeout(() => setAddedMsg(false), 2500);
  };

  const handleBuyNow = () => {
    if (!product.inStock) return;
    if (!selectedSize) { setSizeError(true); return; }
    setSizeError(false);
    addItem(product, selectedSize, qty);
    router.push("/checkout");
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4 sm:py-8">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link href="/" className="hover:text-black transition-colors">Home</Link>
          <span>/</span>
          <Link href={`/${product.gender}`} className="hover:text-black transition-colors capitalize">
            {product.gender}
          </Link>
          <span>/</span>
          <span className="text-black capitalize">{product.name}</span>
        </nav>

        {/* ── PRODUCT BODY: image left + info right ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-start relative">

          {/* ─── LEFT: Images ─── */}
          <div>
            {/* ── Main image with Amazon-style zoom lens ── */}
            <div
              ref={imgRef}
              className="relative aspect-[3/4] bg-[#f5f5f5] rounded-sm overflow-hidden mb-3 select-none"
              style={{ cursor: zoomActive ? "crosshair" : "zoom-in" }}
              onMouseEnter={() => setZoomActive(true)}
              onMouseLeave={() => setZoomActive(false)}
              onMouseMove={handleMouseMove}
            >
              <Image
                src={currentImage}
                alt={product.name}
                fill
                className="object-cover pointer-events-none"
                priority
                unoptimized
              />

              {/* Badges */}
              {product.isNew && (
                <span className="absolute top-4 left-4 bg-white text-black text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-widest z-10">
                  New
                </span>
              )}

              {/* Wishlist button */}
              <button
                onClick={() => toggle(product.id)}
                className="absolute top-4 right-4 h-10 w-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 transition-colors z-10"
              >
                <Heart size={18} className={wished ? "fill-red-500 text-red-500" : "text-black"} />
              </button>

              {/* ── Zoom LENS box — follows cursor ── */}
              {zoomActive && (
                <div
                  className="absolute pointer-events-none"
                  style={{
                    width: `${LENS_W}%`,
                    height: `${LENS_H}%`,
                    left: `${lensPos.x - LENS_W / 2}%`,
                    top: `${lensPos.y - LENS_H / 2}%`,
                    background: "rgba(191, 210, 255, 0.25)",
                    border: "1.5px solid rgba(99, 149, 255, 0.55)",
                    backdropFilter: "brightness(1.05)",
                    zIndex: 20,
                  }}
                />
              )}
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => { setActiveImg(i); setZoomActive(false); }}
                  className={`relative shrink-0 w-16 sm:w-20 h-20 sm:h-24 rounded-sm overflow-hidden border-2 transition-colors ${activeImg === i ? "border-black" : "border-transparent hover:border-gray-300"
                    }`}
                >
                  <Image src={img} alt="" fill className="object-cover" unoptimized />
                </button>
              ))}
            </div>
          </div>

          {/* ─── RIGHT: Product info (hidden while zoom is active on large screens) ─── */}
          <div className={`flex flex-col transition-opacity duration-150 ${zoomActive ? "lg:opacity-0 lg:pointer-events-none" : "opacity-100"}`}>
            {/* Tags */}
            <div className="flex gap-2 mb-3">
              {product.isBestseller && (
                <span className="bg-black text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-widest">
                  Bestseller
                </span>
              )}
              {product.isNew && (
                <span className="bg-gray-100 text-black text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-widest">
                  New Arrival
                </span>
              )}
            </div>

            <h1 className="text-[26px] md:text-[32px] font-semibold text-black leading-tight mb-2">
              {product.name}
            </h1>



            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6 pb-6 border-b border-gray-100">
              <span className="text-3xl font-bold text-black">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              <span className="text-xl text-gray-400 line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
              {discount > 0 && (
                <span className="text-green-600 text-base font-semibold">{discount}% off</span>
              )}
            </div>

            {/* Size */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <p className={`text-sm font-semibold ${sizeError ? "text-red-500" : "text-black"}`}>
                  Size {sizeError && <span className="font-normal">— Please select a size</span>}
                </p>
                <button className="text-xs text-gray-400 underline hover:text-black transition-colors">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => { setSelectedSize(size); setSizeError(false); }}
                    className={`h-9 sm:h-10 min-w-[44px] sm:min-w-[48px] px-2 sm:px-3 border text-xs sm:text-sm font-medium rounded-sm transition-all ${selectedSize === size
                      ? "border-black bg-black text-white"
                      : "border-[#d0d0d0] text-black hover:border-black"
                      }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-3 mb-6">
              <p className="text-sm font-semibold text-black">Qty:</p>
              <div className="flex items-center border-2 border-[#222222] rounded-sm">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 flex items-center justify-center text-black hover:bg-gray-50 transition-colors text-lg">−</button>
                <span className="w-10 text-center text-sm font-medium">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="w-10 h-10 flex items-center justify-center text-black hover:bg-gray-50 transition-colors text-lg">+</button>
              </div>
            </div>

            {/* Action buttons — side by side on mobile, stacked on desktop */}
            <div className="flex flex-row sm:flex-col gap-2 sm:gap-3 mb-6 sm:mb-8">
              {!product.inStock ? (
                <div className="w-full bg-gray-100 text-gray-400 text-sm font-semibold py-3 rounded-sm text-center border-2 border-[#222222]">
                  Out of Stock
                </div>
              ) : (
                <>
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 sm:w-full border-2 border-black text-black font-semibold py-2.5 sm:py-4 rounded-sm hover:bg-black hover:text-white transition-colors flex items-center justify-center gap-1.5 text-xs sm:text-base"
                  >
                    <ShoppingCart size={15} className="sm:w-[18px] sm:h-[18px]" />
                    {addedMsg ? "Added ✓" : "Add to Cart"}
                  </button>
                  <button
                    onClick={handleBuyNow}
                    className="flex-1 sm:w-full bg-black text-white text-xs sm:text-base font-semibold py-2.5 sm:py-4 rounded-sm hover:bg-gray-900 transition-colors"
                  >
                    Buy Now
                  </button>
                </>
              )}
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 py-4 sm:py-6 border-t border-gray-100">
              {[
                { icon: <Truck size={18} />, text: "Free Delivery above ₹999" },
                { icon: <RefreshCw size={18} />, text: "Easy 7-day Returns" },
                { icon: <Shield size={18} />, text: "100% Authentic" },
              ].map((badge, i) => (
                <div key={i} className="flex flex-col items-center text-center gap-1.5">
                  <div className="text-black">{badge.icon}</div>
                  <p className="text-[11px] text-gray-500 leading-snug">{badge.text}</p>
                </div>
              ))}
            </div>

          </div>

          {/* ─── ZOOM RESULT PANEL ───
              Appears over the right column when hovering on the image.
              Shows a 3× magnified portion centred on the cursor position.      */}
          {zoomActive && (
            <div
              className="hidden lg:block absolute top-0 right-0 rounded-lg overflow-hidden border-2 border-[#222222] bg-white shadow-[0_4px_16px_rgba(0,0,0,0.25)] pointer-events-none"
              style={{
                width: "calc(50% - 32px)",
                aspectRatio: "3 / 4",
                backgroundImage: `url(${currentImage})`,
                backgroundSize: `${ZOOM * 100}% ${ZOOM * 100}%`,
                backgroundPosition: `${bgX}% ${bgY}%`,
                backgroundRepeat: "no-repeat",
                zIndex: 30,
              }}
            />
          )}
        </div>

        {/* ── Accordion sections ── */}
        <AccordionSections description={product.description} />



        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-10 sm:mt-16">
            <h2 className="text-lg font-semibold text-black mb-6">
              Related products with free delivery on eligible orders
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
              {related.map((p) => (
                <Link key={p.id} href={`/products/${p.id}`} className="group block">
                  <div className="relative aspect-[3/4] bg-[#f5f5f5] rounded-sm overflow-hidden mb-2">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      unoptimized
                    />
                  </div>
                  <p className="text-sm font-medium line-clamp-1">{p.name}</p>
                  <p className="text-sm text-gray-600 mt-0.5">₹{p.price.toLocaleString("en-IN")}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
