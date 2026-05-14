"use client";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingCart } from "lucide-react";
import { useWishlistStore, useCartStore } from "@/lib/store";
import { Product } from "@/lib/types";

interface Props {
  product: Product;
  variant?: "dark" | "light";
}

export default function ProductCard({ product, variant = "light" }: Props) {
  const { toggle, has } = useWishlistStore();
  const { addItem } = useCartStore();
  const wished = has(product.id);
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div className="group relative flex flex-col">
      {/* Image container — zoom on hover */}
      <Link
        href={`/products/${product.id}`}
        className={`relative block overflow-hidden rounded-[4px] ${variant === "dark" ? "bg-[#111]" : "bg-[#f5f5f5]"
          }`}
        style={{ aspectRatio: "3/4" }}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          unoptimized
        />

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isNew && (
            <span className="bg-white text-black text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-sm uppercase tracking-[1px]">
              New
            </span>
          )}
          {product.isBestseller && (
            <span className="bg-black text-white text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-sm uppercase tracking-[1px]">
              Bestseller
            </span>
          )}
          {discount >= 30 && (
            <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-sm uppercase tracking-[1px]">
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggle(product.id);
          }}
          className="absolute top-2 right-2 h-10 w-10 sm:h-8 sm:w-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
          aria-label="Add to wishlist"
        >
          <Heart
            size={15}
            className={wished ? "fill-red-500 text-red-500" : "text-black"}
          />
        </button>

        {/* Permanent black price + cart bar — always visible at bottom */}
        <div className="absolute inset-x-0 bottom-0 bg-black flex items-center justify-between px-2 sm:px-3 py-2 sm:py-2.5">
          <span className="text-white text-xs sm:text-sm font-semibold">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          <button
            onClick={(e) => {
              e.preventDefault();
              addItem(product, product.sizes?.[0] || "M");
            }}
            className="text-white hover:opacity-70 transition-opacity"
            aria-label="Add to cart"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </Link>

      {/* Product Info */}
      <div className="mt-1 sm:mt-2 px-0">
        <Link href={`/products/${product.id}`}>
          <p
            className={`text-xs sm:text-sm font-medium line-clamp-1 hover:underline ${variant === "dark" ? "text-white" : "text-[#121212]"
              }`}
          >
            {product.name}
          </p>
        </Link>
        <p
          className={`text-[10px] sm:text-xs mt-0.5 capitalize ${variant === "dark" ? "text-white/40" : "text-gray-400"
            }`}
        >
          {product.subcategory.replace("-", " ")}
        </p>
        <div className="flex items-baseline gap-2 mt-1">
          <span
            className={`font-semibold text-xs sm:text-sm ${variant === "dark" ? "text-white" : "text-black"
              }`}
          >
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          <span
            className={`text-[10px] sm:text-xs line-through ${variant === "dark" ? "text-white/30" : "text-gray-400"
              }`}
          >
            ₹{product.originalPrice.toLocaleString("en-IN")}
          </span>
          {discount > 0 && (
            <span className="text-green-600 text-xs font-medium">
              {discount}% off
            </span>
          )}
        </div>

      </div>
    </div>
  );
}
