"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { FaUser } from "react-icons/fa";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { RxHamburgerMenu, RxCross2 } from "react-icons/rx";
import { useSession } from "next-auth/react";
import { Profile } from "./Profile";
import { useProductStore } from "@/app/store/products";
import CartModal from "./Cartmodal";


const navLinks = [
  { name: "Shop", href: "/" },
  { name: "About", href: "/Navcompo/about" },
  { name: "FAQ", href: "/Navcompo/faq" },
  { name: "Gift Card", href: "/Navcompo/gift" },
  { name: "Contact", href: "/Navcompo/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isCartOpen, setCartOpen] = useState(false);


  const { data: authData, status } = useSession();

    const productCount = useProductStore((state) => state.mycart.length);


  return (
    <header className="w-full border-b   bg-[#fdfdf9] border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            <span className="text-[27px]">S</span>hree
          </h1>
          <p className="text-sm font-bold text-gray-600">Funky Printed Bags</p>
        </div>

        <nav className="hidden md:flex space-x-9">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`font-[640] md:text-[16px] transition-colors ${pathname === link.href
                  ? "text-gray-500"
                  : "text-black hover:text-gray-500"
                }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center space-x-4 md:space-x-6">
         


          {status === "loading" ? null : (
            <>
              {authData ? (
                <Profile authData={authData.user} />
              ) : (
                <Link
                  href="/login"
                  className="hidden md:flex items-center  hover:text-gray-500 font-medium" >
                  <FaUser className="mr-1 text-[14px]" />{" "}
                  <span className="text-[16px] font-[550]">Log In</span>
                </Link>

              )}
            </>
          )}

         <button
        onClick={() => setCartOpen(true)}
        className="relative cursor-pointer"
        aria-label="Cart"
      >
        <HiOutlineShoppingBag className="text-2xl" />
        <span className="absolute -top-2 -right-2 text-xs bg-black text-white rounded-full w-5 h-5 flex items-center justify-center">
          {productCount}
        </span>
      </button>

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setCartOpen(false)}
      />


          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            {menuOpen ? <RxCross2 /> : <RxHamburgerMenu />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden px-4 py-4 border-t space-y-4 bg-white">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`block text-base font-medium ${pathname === link.href
                  ? "text-gray-500"
                  : "text-black hover:text-gray-500"
                }`}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}

 
          <Link
            href="/login"
            className={`flex items-center font-medium ${pathname === "/login"
                ? "text-gray-500"
                : "text-black hover:text-gray-500"
              }`}
            onClick={() => setMenuOpen(false)}
          >
            <FaUser className="mr-2 text-[14px]" />
            <span className="text-[15px] font-[550]">Log In</span>
          </Link>
        </div>
      )}
    </header>
  );
}
