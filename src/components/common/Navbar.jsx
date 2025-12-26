"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  X,
  ChevronDown,
  Search,
  ShoppingCart,
  User,
} from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [printOpen, setPrintOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">

            {/* LEFT - MOBILE MENU */}
            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>

            {/* LOGO */}
            <Link href="/" className="flex items-center">
              <Image
                src="/meter_logo.avif" // put logo in /public
                alt="Logo"
                width={80}
                height={35}
              />
            </Link>

            {/* DESKTOP MENU */}
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/" className="hover:text-gray-600">
                Home
              </Link>

              {/* DROPDOWN */}
              <div className="relative">
                <button
                  className="flex items-center gap-1 hover:text-gray-600"
                  onClick={() => setPrintOpen(!printOpen)}
                >
                  Print <ChevronDown size={16} />
                </button>

                {printOpen && (
                  <div className="absolute top-full left-0 bg-white shadow-md border mt-2 w-48">
                    <Link href="/collections/custom-patterns" className="block px-4 py-2 hover:bg-gray-100">
                      Your Own Patterns
                    </Link>
                    <Link href="/collections/featured-patterns" className="block px-4 py-2 hover:bg-gray-100">
                      Featured Patterns
                    </Link>
                    <Link href="/collections/wholesale" className="block px-4 py-2 hover:bg-gray-100">
                      Wholesale
                    </Link>
                  </div>
                )}
              </div>

              <Link href="/contact">Contact us</Link>
              <Link href="/how-to-order">To order</Link>
            </nav>

            {/* RIGHT ICONS */}
            <div className="flex items-center gap-4">
              <button onClick={() => setSearchOpen(true)}>
                <Search size={20} />
              </button>

              <Link href="/account/login">
                <User size={20} />
              </Link>

              <Link href="/cart">
                <ShoppingCart size={20} />
              </Link>
            </div>
          </div>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t">
            <Link href="/" className="block px-4 py-3 border-b">
              Home
            </Link>

            <button
              className="w-full text-left px-4 py-3 border-b flex justify-between"
              onClick={() => setPrintOpen(!printOpen)}
            >
              Print <ChevronDown />
            </button>

            {printOpen && (
              <div className="bg-gray-50">
                <Link href="/collections/custom-patterns" className="block px-6 py-2">
                  Your Own Patterns
                </Link>
                <Link href="/collections/featured-patterns" className="block px-6 py-2">
                  Featured Patterns
                </Link>
                <Link href="/collections/wholesale" className="block px-6 py-2">
                  Wholesale
                </Link>
              </div>
            )}

            <Link href="/contact" className="block px-4 py-3 border-b">
              Contact us
            </Link>
            <Link href="/how-to-order" className="block px-4 py-3">
              To order
            </Link>
          </div>
        )}
      </header>

      {/* SEARCH MODAL */}
      {searchOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md p-6 relative">
            <button
              className="absolute right-4 top-4"
              onClick={() => setSearchOpen(false)}
            >
              <X />
            </button>
            <input
              type="text"
              placeholder="Search..."
              className="w-full border px-4 py-2"
            />
          </div>
        </div>
      )}
    </>
  );
}
