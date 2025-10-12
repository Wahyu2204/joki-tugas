// src/components/nav.jsx

"use client"; // Ini wajib ada karena kita pakai state (useState)

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  // State untuk mengontrol buka/tutup menu di mobile
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-gray-600/20 backdrop-blur-sm border-b border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center space-x-8">
            {/* Logo / Brand Name */}
            <Link
              href="/"
              className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600"
            >
              JokiTugas
            </Link>
            {/* Nav Links - Desktop */}
            <div className="hidden md:flex items-center space-x-5">
              <Link
                href="#kontak"
                className="font-semibold text-sm text-gray-300 hover:text-white transition-colors duration-300"
              >
                Daftar Tugas
              </Link>
              <Link
                href="#kontak"
                className="font-semibold text-sm text-gray-300 hover:text-white transition-colors duration-300"
              >
                Harga
              </Link>
              <Link
                href="#kontak"
                className="font-semibold text-sm text-gray-300 hover:text-white transition-colors duration-300"
              >
                Berita
              </Link>
            </div>
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block space-x-2">
            <button className="text-xs bg-gray-800/50 backdrop-blur-sm hover:bg-gray-700 border-1 border-gray-400 text-white py-1 px-3 rounded transition-all duration-300">
              Sign up
            </button>

            <button className="text-xs bg-emerald-800 hover:bg-emerald-700 border-1 border-emerald-400 text-white py-1 px-3 rounded transition-all duration-300">
              Sign in
            </button>
          </div>

          {/* Hamburger Menu Button - Mobile */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? (
                // Ikon 'X' (Close)
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                // Ikon Hamburger
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16m-7 6h7"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden px-4 pt-2 pb-4 space-y-2">
          <Link
            href="#layanan"
            className="block text-gray-300 hover:text-white rounded-md px-3 py-2"
          >
            Layanan
          </Link>
          <Link
            href="#cara-kerja"
            className="block text-gray-300 hover:text-white rounded-md px-3 py-2"
          >
            Cara Kerja
          </Link>
          <Link
            href="#kontak"
            className="block text-gray-300 hover:text-white rounded-md px-3 py-2"
          >
            Kontak
          </Link>
          <button className="w-full mt-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-5 rounded-lg transition-all duration-300">
            Pesan Sekarang
          </button>
        </div>
      )}
    </nav>
  );
}
