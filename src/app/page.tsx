"use client";

import Link from "next/link";
import { useAuth } from "../context/AuthContext";

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="/images/pic-header.jpg"
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-3 lg:px-4 py-3">
          {/* Centered Content Layout */}
          <div className="text-center space-y-6">
            {/* Logo Section */}
            <div className="flex justify-center mb-12">
              <div className="relative">
                {/* Premium Logo Container */}
                <div className="bg-white/95 backdrop-blur-lg rounded-3xl p-6 lg:p-8 shadow-2xl border border-white/50">
                  <img
                    src="/images/posincom.png"
                    alt="Posincom Logo"
                    className="w-full mx-auto drop-shadow-xl"
                  />
                </div>

                {/* Floating Badge */}
                <div className="absolute -top-3 -right-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-pulse">
                  ฟรี 30 วัน!
                </div>
              </div>
            </div>

            {/* Main Headline */}
            <div className="space-y-4 max-w-4xl mx-auto">
              <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                โปรแกรมขายสินค้า
              </h1>
            </div>

            {/* Subtitle */}
            <div className="space-y-2 max-w-3xl mx-auto">
              <p className="text-xl sm:text-2xl lg:text-3xl text-white font-medium">
                เหมาะกับร้านค้าทั่วไป ใช้งานง่าย
              </p>
              <p className="text-base sm:text-lg lg:text-xl text-white leading-relaxed">
                ระบบครบครัน มีฟีเจอร์ที่จำเป็นทั้งหมด พร้อมทดลองใช้งาน 30
                วันเต็ม
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
              {!user ? (
                <>
                  <Link
                    href="/register"
                    className="group relative inline-flex items-center justify-center px-12 py-5 bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-500 text-gray-900 text-xl font-bold rounded-2xl hover:from-yellow-500 hover:via-yellow-600 hover:to-orange-600 transform hover:scale-105 transition-all duration-300 shadow-2xl min-w-[280px]"
                  >
                    <i className="fas fa-download mr-3 text-xl"></i>
                    ดาวน์โหลดใช้งานฟรี!
                  </Link>
                  <Link
                    href="/login"
                    className="group inline-flex items-center justify-center px-12 py-5 border-2 border-white/80 text-white text-xl font-semibold rounded-2xl hover:bg-white/20 hover:border-white transition-all duration-300 backdrop-blur-sm min-w-[280px]"
                  >
                    <i className="fas fa-sign-in-alt mr-3"></i>
                    เข้าสู่ระบบ
                  </Link>
                </>
              ) : (
                <Link
                  href="/userpage"
                  className="group inline-flex items-center justify-center px-12 py-5 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-700 text-white text-xl font-bold rounded-2xl hover:from-purple-700 hover:via-purple-800 hover:to-indigo-800 transform hover:scale-105 transition-all duration-300 shadow-2xl min-w-[280px]"
                >
                  <i className="fas fa-user mr-3 text-xl"></i>
                  ไปยังหน้าผู้ใช้
                </Link>
              )}
            </div>

            {/* Stats Grid - Centered and Balanced */}
            <div className="pt-6">
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                <div className="group bg-white/15 backdrop-blur-md rounded-2xl p-6 text-center border border-white/30 hover:bg-white/25 transition-all duration-300 hover:scale-105">
                  <div className="text-4xl font-bold bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent mb-3">
                    30
                  </div>
                  <div className="text-white text-sm font-medium">
                    วันทดลองใช้ฟรี
                  </div>
                  <div className="w-10 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full mx-auto mt-3"></div>
                </div>


                <div className="group bg-white/15 backdrop-blur-md rounded-2xl p-6 text-center border border-white/30 hover:bg-white/25 transition-all duration-300 hover:scale-105">
                  <div className="text-4xl font-bold bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent mb-3">
                    100%
                  </div>
                  <div className="text-white text-sm font-medium">ปลอดภัย</div>
                  <div className="w-10 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full mx-auto mt-3"></div>
                </div>

                <div className="group bg-white/15 backdrop-blur-md rounded-2xl p-6 text-center border border-white/30 hover:bg-white/25 transition-all duration-300 hover:scale-105">
                  <div className="text-4xl font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent mb-3">
                    ∞
                  </div>
                  <div className="text-white text-sm font-medium">
                    อัพเดทฟรี
                  </div>
                  <div className="w-10 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mx-auto mt-3"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              ฟีเจอร์ที่ครบครัน
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              โปรแกรมขายสินค้าที่ออกแบบมาเพื่อร้านค้าทุกประเภท
              พร้อมฟีเจอร์ที่จะช่วยให้ธุรกิจของคุณเติบโต
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Feature Card 1 */}
            <div className="group bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-blue-200 hover:border-blue-300">
              <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-cash-register text-2xl text-white"></i>
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                ระบบขายสินค้า
              </h3>
              <p className="text-gray-600 leading-relaxed">
                ระบบขายสินค้าที่ใช้งานง่าย รองรับบาร์โค้ด คำนวณเงินทอนอัตโนมัติ
                และพิมพ์ใบเสร็จได้ทันที
              </p>
            </div>

            {/* Feature Card 2 */}
            <div className="group bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-green-200 hover:border-green-300">
              <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-boxes text-2xl text-white"></i>
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                จัดการสต็อกสินค้า
              </h3>
              <p className="text-gray-600 leading-relaxed">
                ติดตามสต็อกสินค้าแบบเรียลไทม์ แจ้งเตือนเมื่อสินค้าใกล้หมด
                และจัดการการสั่งซื้อได้อย่างมีประสิทธิภาพ
              </p>
            </div>

            {/* Feature Card 3 */}
            <div className="group bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-purple-200 hover:border-purple-300">
              <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-chart-line text-2xl text-white"></i>
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                รายงานและวิเคราะห์
              </h3>
              <p className="text-gray-600 leading-relaxed">
                สร้างรายงานยอดขาย กำไร และวิเคราะห์ประสิทธิภาพของธุรกิจ
                พร้อมกราฟที่เข้าใจง่าย
              </p>
            </div>

            {/* Feature Card 4 */}
            <div className="group bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-orange-200 hover:border-orange-300">
              <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-users text-2xl text-white"></i>
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                จัดการลูกค้า
              </h3>
              <p className="text-gray-600 leading-relaxed">
                บันทึกข้อมูลลูกค้า ประวัติการซื้อ
                และสร้างโปรโมชั่นพิเศษสำหรับลูกค้าประจำ
              </p>
            </div>

            {/* Feature Card 5 */}
            <div className="group bg-gradient-to-br from-teal-50 to-teal-100 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-teal-200 hover:border-teal-300">
              <div className="w-16 h-16 bg-teal-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-mobile-alt text-2xl text-white"></i>
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                ใช้งานง่าย
              </h3>
              <p className="text-gray-600 leading-relaxed">
                ออกแบบมาให้ใช้งานได้ง่าย ไม่ซับซ้อน เหมาะกับผู้ใช้งานทุกระดับ
                พร้อมคู่มือการใช้งาน
              </p>
            </div>

            {/* Feature Card 6 */}
            <div className="group bg-gradient-to-br from-red-50 to-red-100 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-red-200 hover:border-red-300">
              <div className="w-16 h-16 bg-red-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-shield-alt text-2xl text-white"></i>
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                ความปลอดภัย
              </h3>
              <p className="text-gray-600 leading-relaxed">
                ระบบรักษาความปลอดภัยข้อมูลระดับสูง สำรองข้อมูลอัตโนมัติ
                และควบคุมสิทธิ์การเข้าถึง
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              ทำไมต้องเลือกเรา?
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-check text-white text-lg"></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    ใช้งานฟรี 30 วัน
                  </h3>
                  <p className="text-gray-600">
                    ทดลองใช้งานครบทุกฟีเจอร์นาน 30 วันเต็ม ไม่มีข้อจำกัด
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-headset text-white text-lg"></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    ซัพพอร์ต 24/7
                  </h3>
                  <p className="text-gray-600">
                    ทีมงานพร้อมให้ความช่วยเหลือตลอด 24 ชั่วโมง ทุกวัน
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-sync-alt text-white text-lg"></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    อัพเดทฟรีตลอดชีพ
                  </h3>
                  <p className="text-gray-600">
                    รับการอัพเดทฟีเจอร์ใหม่และการปรับปรุงฟรีตลอดไป
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-rocket text-white text-lg"></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    เริ่มใช้งานได้ทันที
                  </h3>
                  <p className="text-gray-600">
                    ไม่ต้องติดตั้งซับซ้อน เพียงดาวน์โหลดก็ใช้งานได้เลย
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center lg:text-right">
              <img
                src="/logo/jingjungLogo.png"
                alt="JingJung POS"
                className="h-32 lg:h-48 mx-auto lg:mx-0 mb-8"
              />
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  เริ่มต้นใช้งานวันนี้
                </h3>
                <p className="text-gray-600 mb-6">
                  ร่วมเป็นส่วนหนึ่งกับผู้ประกอบการนับพันร้านที่เลือกใช้ระบบของเรา
                </p>
                {!user && (
                  <Link
                    href="/register"
                    className="inline-flex items-center justify-center w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-bold rounded-xl hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
                  >
                    <i className="fas fa-download mr-2"></i>
                    ดาวน์โหลดฟรีเลย!
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <img
                src="/logo/jingjungLogo.png"
                alt="JingJung POS"
                className="h-12 mr-3"
              />
              <h3 className="text-2xl font-bold">จิงจัง-พีโอเอส</h3>
            </div>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              โปรแกรมขายสินค้าที่ใช้งานง่าย เหมาะกับร้านค้าทุกประเภท
              พร้อมฟีเจอร์ครบครันและการสนับสนุนตลอด 24 ชั่วโมง
            </p>
            <div className="border-t border-gray-700 pt-8">
              <p className="text-gray-400">
                © 2025 จิงจัง-พีโอเอส. สงวนลิขสิทธิ์.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
