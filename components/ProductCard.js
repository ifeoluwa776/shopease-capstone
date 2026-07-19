"use client";

import Link from "next/link";
import Image from "next/image";
import { FaStar, FaShoppingCart } from "react-icons/fa";

export default function ProductCard({ product }) {
  const { id, title, price, image, category, rating, inStock } = product;

  const originalPrice = price * 1.35;

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Product Image */}
      <div className="relative h-48 bg-gray-50">

        {/* Category Badge */}
        <span className="absolute left-3 top-3 z-10 rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold uppercase text-orange-600">
          {category}
        </span>

        {/* Out of Stock Overlay */}
        {!inStock && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/80">
            <span className="rounded-md bg-red-100 px-3 py-2 text-sm font-semibold text-red-600">
              Out of Stock
            </span>
          </div>
        )}

        <Image
          src={image}
          alt={title}
          fill
          className="object-contain p-4 transition duration-300 hover:scale-105"
        />
      </div>

      {/* Product Details */}
      <div className="flex flex-col p-5">

        <Link href={`/product/${id}`}>
          <h3 className="mb-2 cursor-pointer text-base font-medium text-gray-800 hover:text-orange-500">
            {title}
          </h3>
        </Link>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-orange-500">
            ${price.toFixed(2)}
          </span>

          <span className="text-sm text-gray-400 line-through">
            ${originalPrice.toFixed(2)}
          </span>
        </div>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-1">
          <FaStar className="text-yellow-400" />
          <span className="text-sm text-gray-600">{rating}</span>
        </div>

        {/* Button */}
        <Link
          href={`/product/${id}`}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-orange-500 py-3 font-semibold text-white transition hover:bg-orange-600"
        >
          <FaShoppingCart />
          View Product
        </Link>

      </div>
    </div>
  );
}