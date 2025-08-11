"use client";

import Link from "next/link";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";

export default function Navigation() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link
              href="/"
              className="flex gap-2 items-center p-1 text-xl font-bold text-gray-800 hover:text-blue-600"
            >
              <img
                src="./logo/jingjungLogo.png"
                alt="JingJung-POS Logo"
                className="h-8"
              />
              จิงจัง-พีโอเอส
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-4">
            {!user ? (
              <>
                <Link
                  href="/login"
                  className="text-gray-600 text-xl hover:text-blue-600 px-3 py-2 rounded-md font-medium"
                >
                  เข้าสู่ระบบ
                </Link>
                <Link
                  href="/register"
                  className="bg-blue-500 text-xl hover:bg-blue-600 text-white px-4 py-2 rounded-md font-medium transition duration-200"
                >
                  ลงทะเบียน
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/userpage"
                  className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                >
                  หน้าผู้ใช้
                </Link>
                <span className="text-gray-500 text-sm">{user.email}</span>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium transition duration-200"
                >
                  ออกจากระบบ
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
