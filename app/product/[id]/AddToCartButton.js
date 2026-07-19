"use client";

import { FaShoppingCart } from "react-icons/fa";
import { useCart } from "../../../context/CartContext";

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => addToCart(product)}
      disabled={!product.inStock}
      className={`mt-8 flex w-full items-center justify-center gap-3 rounded-xl py-4 text-lg font-semibold text-white transition ${
        product.inStock
          ? "bg-orange-500 hover:bg-orange-600"
          : "cursor-not-allowed bg-gray-400"
      }`}
    >
      <FaShoppingCart />

      {product.inStock ? "Add to Cart" : "Unavailable"}
    </button>
  );
}