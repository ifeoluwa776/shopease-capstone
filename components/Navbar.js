"use client";

import Link from "next/link";
import { FaShoppingCart, FaStore } from "react-icons/fa";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-200">
      <div className="mx-auto grid h-16 w-full grid-cols-[1fr_auto_1fr] items-center px-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <FaStore className="text-2xl text-orange-500" />

          <span className="text-2xl font-bold text-orange-500">
            ShopEase
          </span>
        </Link>


        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">

          <Link
            href="/"
            className="font-medium text-gray-700 transition hover:text-orange-500"
          >
            Home
          </Link>


          <Link
            href="/cart"
            className="font-medium text-gray-700 transition hover:text-orange-500"
          >
            Cart
          </Link>

        </nav>



        {/* Cart */}
        <Link href="/cart" className="justify-self-end">

          <div className="relative flex cursor-pointer items-center gap-2 rounded-full bg-orange-500 px-5 py-2 text-white transition hover:bg-orange-600">

            <FaShoppingCart />

            <span className="font-semibold">
              Cart
            </span>


            {totalItems > 0 && (
              <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs font-bold">
                {totalItems}
              </span>
            )}

          </div>

        </Link>


      </div>
    </header>
  );
}
