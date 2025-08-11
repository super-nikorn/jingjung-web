"use client";

import Link from "next/link";
import { useAuth } from "../context/AuthContext";

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section
        className="relative h-screen bg-center bg-cover"
        style={{ backgroundImage: "url('/images/pic-header.jpg')",
          height: '400px'
        }}
      >
        <div className="absolute inset-0 bg-black opacity-50" />
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-2 p-6">
            โปรแกรมขายสินค้า
            <span className="text-white block">จิงจัง-พีโอเอส</span>
          </h1>
          <p className="text-white text-xl mb-4 max-w-2xl mx-auto">
            มีให้ทดลองใช้งานนานถึง 30 วัน
          </p>
          {!user ? (
            <Link
              href="/register"
              className="bg-yellow-400 text-gray-900 px-10 py-4 rounded-full text-xl font-bold hover:bg-yellow-500 transition-colors shadow-lg"
            >
              สมัครใช้ฟรี!
            </Link>
          ) : (
            <Link
              href="/userpage"
              className="bg-purple-600 text-white px-10 py-4 rounded-full text-xl font-bold hover:bg-purple-700 transition-colors shadow-lg"
            >
              ไปยังหน้าผู้ใช้
            </Link>
          )}
          <div className="mt-8 flex gap-4">
            <a href="#" className="bg-white px-4 py-2 rounded-lg shadow">
              <i className="fab fa-apple text-2xl mr-2"></i>App Store
            </a>
            <a href="#" className="bg-white px-4 py-2 rounded-lg shadow">
              <i className="fab fa-google-play text-2xl mr-2"></i>Google Play
            </a>
            <a href="#" className="bg-white px-4 py-2 rounded-lg shadow">
              <i className="fab fa-windows text-2xl mr-2"></i>Windows
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              ฟีเจอร์หลัก
            </h2>
            <p className="text-lg text-gray-600">
              ทำงานได้ครบครันสำหรับระบบจิงจุง
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl shadow-md text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <i className="fas fa-user text-white text-xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                ระบบผู้ใช้
              </h3>
              <p className="text-gray-600">
                ลงทะเบียน เข้าสู่ระบบ และจัดการข้อมูลได้อย่างปลอดภัย
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl shadow-md text-center">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <i className="fas fa-shield-alt text-white text-xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                HWID Security
              </h3>
              <p className="text-gray-600">
                ระบบยืนยันตัวตนด้วย Hardware ID เพื่อความปลอดภัยสูงสุด
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl shadow-md text-center">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <i className="fas fa-user-cog text-white text-xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Admin Dashboard
              </h3>
              <p className="text-gray-600">
                ระบบจัดการผู้ใช้และข้อมูลสำหรับแอดมิน
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
