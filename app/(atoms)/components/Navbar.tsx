"use client";

import { useState } from "react";
import { UserButton, useUser } from "@clerk/nextjs";
import { usePathname, useRouter } from "next/navigation";
import { CircleUserRound, Menu, Search, ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/hooks/useCart";
import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  const pathname = usePathname(); // next-navigation
  const router = useRouter(); // next-navigation
  const { user } = useUser(); // clerk
  const cart = useCart(); // custom hook (añadir items al carro)

  const [dropdownMenu, setDropdawnMenu] = useState(false);
  const [query, setQuery] = useState("");

  return (
    <div className="flex justify-between items-center sticky top-0 z-10 py-2 px-10 gap-2 bg-white max-sm:px-2">
      <Link href="/">
        <Image src="/techcom.png" alt="logo" width={130} height={100} />
      </Link>

      <div className="flex items-center gap-4 text-base-bold max-lg:hidden">
        <Link
          href="/"
          className={`hover:text-blue-500 ${pathname === "/" && "text-blue-500"}`}
        >
          Home
        </Link>
        <Link
          href={user ? "/wishlist" : "/sign-in"}
          className={`hover:text-blue-500 ${
            pathname === "/wishlist" && "text-blue-500"
          }`}
        >
          Wishlist
        </Link>
        <Link
          href={user ? "/orders" : "/sign-in"}
          className={`hover:text-blue-500 ${
            pathname === "/orders" && "text-blue-500"
          }`}
        >
          Orders
        </Link>

        <div className="flex gap-3 border-grey-2 px-3 py-1 items-center rounded-lg">
          <input
            className="outline-none max-sm:max-w-[120px]"
            placeholder="Search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            disabled={query === ""}
            onClick={() => router.push(`/search/${query}`)}
          >
            <Search className="cursor-pointer h-4 w-4 hover:text-blue-500" />
          </button>
          <div className="relative flex gap-3 items-center">
            <Link
              href={"/cart"}
              className="flex items-center border rounded-lg px-2 py-1 hover:bg-black hover:text-white max-md:hidden"
            >
              <ShoppingCart />
              <p className="text-base-bold">Cart ({cart.cartItems.length})</p>
            </Link>
            <Menu
              className="cursor-pointer lg:hidden"
              onClick={() => setDropdawnMenu(!dropdownMenu)}
            />
            {dropdownMenu && (
              <div className="absolute top-12 right-5 flex-col gap-4 p-3 rounded-lg border bg-white text-base-bold lg:hidden">
                <Link href="/" className="hover:text-blue-500">
                  Home
                </Link>
                <Link
                  href={user ? "/wishlist" : "/sign-in"}
                  className={`hover:text-blue-500 ${
                    pathname === "/wishlist" && "text-blue-500"
                  }`}
                >
                  Wishlist
                </Link>
                <Link
                  href="/"
                  className="flex items-center gap-3 border rounded-lg px-2 py-1 hover:bg-black hover:text-white"
                >
                  <ShoppingCart />
                  <p className="text-base-bold">
                    Cart ({cart.cartItems.length})
                  </p>
                </Link>
              </div>
            )}
            {user ? (
              <UserButton afterSignOutUrl="/sign-in" />
            ) : (
              <Link href="/sign-in">
                <CircleUserRound />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
