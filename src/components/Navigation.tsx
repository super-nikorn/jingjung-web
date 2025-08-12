"use client";

import Link from "next/link";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";
import React, { useState, useRef } from "react";
import Image from "next/image";

export default function Navigation() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [featureDropdown, setFeatureDropdown] = useState(false); // desktop
  const [featureDropdownMobile, setFeatureDropdownMobile] = useState(false); // mobile
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  // Close menu on navigation
  const handleNavClick = () => setMenuOpen(false);
  const handleDropdownMobileClose = () => {
    setFeatureDropdownMobile(false);
    setMenuOpen(false);
  };

  // Close dropdown when click outside (desktop only)
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setFeatureDropdown(false);
      }
    }
    if (featureDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [featureDropdown]);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link
              href="/"
              className="flex gap-2 items-center p-1 text-lg sm:text-xl font-bold text-gray-800 hover:text-blue-600"
              onClick={handleNavClick}
            >
              <Image
                src="/logo/jingjungLogo.png"
                alt="JingJung-POS Logo"
                width={32}
                height={32}
                className="h-8"
              />
              <span className="hidden sm:inline">จิงจัง-พีโอเอส</span>
            </Link>
          </div>

          {/* Hamburger for mobile */}
          <div className="flex sm:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {menuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>

          {/* Desktop menu */}
          <div className="hidden sm:flex items-center space-x-2 md:space-x-4">
            <Link
              href="/"
              className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-base md:text-lg font-medium"
            >
              หน้าแรก
            </Link>
            {/* Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-base md:text-lg font-medium flex items-center gap-1 focus:outline-none"
                onClick={() => setFeatureDropdown((v) => !v)}
                type="button"
                aria-haspopup="true"
                aria-expanded={featureDropdown}
              >
                ฟีเจอร์โปรแกรม
                <svg
                  className={`w-4 h-4 ml-1 transition-transform ${
                    featureDropdown ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {featureDropdown && (
                <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50 animate-fadeIn">
                  <Link
                    href="/my-product"
                    className="block text-gray-600 hover:bg-blue-50 hover:text-blue-600 px-3 py-2 rounded-md text-base md:text-lg font-medium items-center gap-1"
                    onClick={() => setFeatureDropdown(false)}
                  >
                    คุณสมบัติหลัก
                  </Link>
                  <Link
                    href="/recommended-use"
                    className="block text-gray-600 hover:bg-blue-50 hover:text-blue-600 px-3 py-2 rounded-md text-base md:text-lg font-medium items-center gap-1"
                    onClick={() => setFeatureDropdown(false)}
                  >
                    แนะนำการใช้งาน
                  </Link>
                  <div className="relative">
                    <Link
                      href="/download"
                      className="block text-gray-600 hover:bg-blue-50 hover:text-blue-600 px-3 py-2 rounded-md text-base md:text-lg font-medium items-center gap-1"
                    >
                      <i className="fas fa-download"></i>
                      ดาวน์โหลด
                    </Link>
                    <span className="absolute -top-0 -right-0 bg-red-500 text-white text-xs px-2 py-0.5 rounded rotate-12 shadow font-bold select-none pointer-events-none">
                      HOT
                    </span>
                  </div>
                </div>
              )}
            </div>
            <Link
              href="/contact"
              className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-base md:text-lg font-medium"
            >
              ติดต่อ
            </Link>
            <Link
              href="/updates"
              className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-base md:text-lg font-medium"
            >
              อัปเดต
            </Link>

            {!user ? (
              <>
                <Link
                  href="/login"
                  className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-base md:text-lg font-medium"
                >
                  เข้าสู่ระบบ
                </Link>
                <Link
                  href="/register"
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-base md:text-lg font-medium transition duration-200"
                >
                  ลงทะเบียน
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/userpage"
                  className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-base md:text-lg font-medium"
                >
                  หน้าผู้ใช้
                </Link>
                <span className="text-gray-500 text-base hidden md:inline">
                  {user.email}
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-base md:text-lg font-medium transition duration-200"
                >
                  ออกจากระบบ
                </button>
              </>
            )}
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {menuOpen && (
        <div className="sm:hidden bg-white shadow-md border-t border-gray-100">
          <div className="px-4 pt-2 pb-4 space-y-1 flex flex-col">
            <Link
              href="/"
              className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium"
              onClick={handleNavClick}
            >
              หน้าแรก
            </Link>
            {/* Dropdown for mobile */}
            <div className="block">
              <button
                className="w-full text-left text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium flex items-center gap-1 focus:outline-none"
                onClick={() => setFeatureDropdownMobile((v) => !v)}
                type="button"
                aria-haspopup="true"
                aria-expanded={featureDropdownMobile}
              >
                ฟีเจอร์โปรแกรม
                <svg
                  className={`w-4 h-4 ml-1 transition-transform ${
                    featureDropdownMobile ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {featureDropdownMobile && (
                <div className="ml-4 border-l border-blue-100 pl-2 mt-1">
                  <Link
                    href="/my-product"
                    className="block px-2 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 text-base font-medium rounded-t-md"
                    onClick={handleDropdownMobileClose}
                  >
                    คุณสมบัติหลัก
                  </Link>
                  <Link
                    href="/recommended-use"
                    className="block px-2 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 text-base font-medium rounded-b-md"
                    onClick={handleDropdownMobileClose}
                  >
                    แนะนำการใช้งาน
                  </Link>
                  <div className="relative">
                    <Link
                      href="/download"
                      className="flex text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium items-center gap-1"
                      onClick={handleNavClick}
                    >
                      <i className="fas fa-download"></i>
                      ดาวน์โหลด
                    </Link>
                    <span className="absolute -top-0 ml-30 bg-red-500 text-white text-xs px-2 py-0.5 rounded rotate-12 shadow font-bold select-none pointer-events-none">
                      HOT
                    </span>
                  </div>
                </div>
              )}
            </div>
            <Link
              href="/contact"
              className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium"
              onClick={handleNavClick}
            >
              ติดต่อ
            </Link>
            <Link
              href="/updates"
              className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium"
              onClick={handleNavClick}
            >
              อัปเดต
            </Link>


            {!user ? (
              <>
                <Link
                  href="/login"
                  className="block text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium"
                  onClick={handleNavClick}
                >
                  เข้าสู่ระบบ
                </Link>
                <Link
                  href="/register"
                  className="block bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-base font-medium transition duration-200"
                  onClick={handleNavClick}
                >
                  ลงทะเบียน
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/userpage"
                  className="block bg-green-300 hover:bg-green-500 px-3 py-2 rounded-md text-base font-medium"
                  onClick={handleNavClick}
                >
                  หน้าผู้ใช้
                </Link>
                <span className="block text-gray-500 text-base px-3 py-1">
                  {user.email}
                </span>
                <button
                  onClick={() => {
                    handleLogout();
                    handleNavClick();
                  }}
                  className="block w-full text-left bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-base font-medium transition duration-200"
                >
                  ออกจากระบบ
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
