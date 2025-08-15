"use client";

import Image from "next/image";
import Link from "next/link";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { useAuth } from "@/context/AuthContext";

export default function HomePage() {
  const { user } = useAuth();

  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col items-center text-center gap-6">
            <div className="relative">
              <Image
                src="/images/posincom.webp"
                alt="Posincom Logo"
                width={360}
                height={120}
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 600px, 720px"
                className="h-auto w-[90vw] max-w-[360px] sm:max-w-[600px] md:max-w-[720px] drop-shadow-xl"
                priority
              />
              <span className="absolute -top-2 -right-3 bg-yellow-300 text-gray-900 text-xs font-bold px-3 py-1 rounded-full shadow">
                ฟรี 30 วัน
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              โปรแกรมขายสินค้า ใช้งานง่าย เหมาะกับร้านค้าทั่วไป
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-2xl">
              ครบทุกฟีเจอร์ที่จำเป็น ใช้งานได้ทันที ไม่ซับซ้อน
              รองรับการเติบโตของธุรกิจคุณ
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
              {!user ? (
                <>
                  <Link
                    href="/download"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-semibold shadow hover:brightness-105 transition"
                  >
                    <i className="fa-solid fa-download mr-2" />
                    ดาวน์โหลดใช้งานฟรี
                  </Link>
                  <Link
                    href="/login"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-2xl border border-white/80 text-white hover:bg-white/10 transition"
                  >
                    <i className="fa-solid fa-right-to-bracket mr-2" />
                    เข้าสู่ระบบ
                  </Link>
                </>
              ) : (
                <Link
                  href="/userpage"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-2xl bg-white text-blue-700 font-semibold shadow hover:bg-blue-50 transition"
                >
                  <i className="fa-solid fa-user mr-2" /> ไปยังหน้าผู้ใช้
                </Link>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4 text-sm text-white/90">
              <span className="inline-flex items-center gap-2">
                <i className="fa-solid fa-circle-check" /> ใช้งานฟรี 30 วัน
              </span>
              <span className="inline-flex items-center gap-2">
                <i className="fa-solid fa-shield-halved" /> ปลอดภัย
              </span>
              <span className="inline-flex items-center gap-2">
                <i className="fa-solid fa-rotate" /> อัพเดทฟรี
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
              ฟีเจอร์เด่น
            </h2>
            <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
              ออกแบบมาเพื่อให้คุณขายได้ลื่นไหล จัดการง่าย ดูรายงานได้ชัดเจน
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-gray-200 p-6 hover:shadow-md transition">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-4">
                <i className="fa-solid fa-cash-register" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                ระบบขายสินค้า
              </h3>
              <p className="text-gray-600 text-sm">
                รองรับบาร์โค้ด คำนวณเงินทอน พิมพ์ใบเสร็จได้ทันที
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 p-6 hover:shadow-md transition">
              <div className="w-10 h-10 rounded-xl bg-green-600 text-white flex items-center justify-center mb-4">
                <i className="fa-solid fa-boxes-stacked" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                จัดการสต็อก
              </h3>
              <p className="text-gray-600 text-sm">
                แจ้งเตือนของใกล้หมด รับเข้า/ตัดออก ตรวจสอบย้อนหลังได้
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 p-6 hover:shadow-md transition">
              <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center mb-4">
                <i className="fa-solid fa-chart-line" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                รายงานที่เข้าใจง่าย
              </h3>
              <p className="text-gray-600 text-sm">
                ดูยอดขาย กำไร และสรุปสำคัญในไม่กี่คลิก
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Callout */}
      <section className="bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="rounded-3xl border border-gray-200 bg-white p-8 md:p-10 flex flex-col md:flex-row items-center gap-8">
            <Image
              src="/logo/jingjungLogo.webp"
              alt="JingJung POS"
              width={128}
              height={128}
              className="h-20 w-20 md:h-24 md:w-24"
            />
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                เริ่มต้นใช้งานวันนี้
              </h3>
              <p className="text-gray-600 mt-2">
                ร้านค้าหลายพันร้านไว้วางใจเรา ลองใช้ฟรีเพื่อดูความต่าง
              </p>
            </div>
            <div className="flex gap-3">
              {!user ? (
                <Link
                  href="https://drive.google.com/uc?export=download&id=1tQL4VBAz8_9whStSFfSzOTO_NemJbt0X"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-blue-600 text-white font-medium shadow hover:bg-blue-700 transition"
                >
                  <i className="fa-solid fa-rocket mr-2" /> เริ่มใช้งานฟรี
                </Link>
              ) : (
                <Link
                  href="/userpage"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-blue-600 text-blue-700 font-medium hover:bg-blue-50 transition"
                >
                  <i className="fa-solid fa-user-check mr-2" /> ไปยังหน้าผู้ใช้
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col items-center text-center gap-3">
            <div className="flex items-center gap-3">
              <Image
                src="/logo/jingjungLogo.webp"
                alt="JingJung POS"
                width={40}
                height={40}
                className="h-10 w-10"
              />
              <span className="text-lg font-semibold">จิงจัง-พีโอเอส</span>
            </div>
            <p className="text-white/70 text-sm">
              © 2025 จิงจัง-พีโอเอส สงวนลิขสิทธิ์
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
