"use client";

import React from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Link from "next/link";
import Image from "next/image";

const DownloadPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <main className="container mx-auto max-w-7xl px-4 py-8">
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
          <h1 className="text-5xl sm:text-7xl font-bold text-center text-gray-800 mb-8">
            ดาวน์โหลด JingJung-POS
          </h1>

          <section className="mb-12 grid md:grid-cols-2 gap-8">
            <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b-2 border-blue-500 pb-2">
                <i className="fas fa-calendar-days text-blue-500 mr-2"></i>
                ทดลองใช้งานฟรี 30 วัน
              </h2>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>
                  ลูกค้าที่ติดตั้งใหม่และติดตั้งครั้งแรก
                  สามารถดาวน์โหลดและใช้งานได้ฟรี 30 วัน
                </li>
                <li>ติดตั้งง่าย เพียงไม่กี่คลิก มีแนะนำการใช้งาน</li>
                <li>สามารถถอนการติดตั้งได้ตลอด</li>
                <li>ไม่มีค่าใช้จ่ายเพิ่มเติม จ่ายครั้งเดียวใช้งานได้ตลอด</li>
                <li>ดาวน์โหลดทดลองใช้งานฟรี ก่อนตัดสินใจซื้อ</li>
                <li>ระบบปฏิบัติการที่รองรับ: Windows 10 ขึ้นไป</li>
                <Link
                  href="https://drive.google.com/uc?export=download&id=1tQL4VBAz8_9whStSFfSzOTO_NemJbt0X"
                  download
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold text-lg transition mb-6"
                >
                  <i className="fas fa-download"></i>
                  ดาวน์โหลด JingJung-POS
                </Link>
              </ul>
            </div>
            <div className="bg-green-50 border border-green-200 p-6 rounded-lg">
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex-1">
                  <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                    <i className="fas fa-tag text-green-600 mr-2"></i>
                    ราคาหลังทดลองใช้งาน
                  </h2>
                  <p className="text-gray-700 mb-2">
                    ราคา 2,000 บาท (จ่ายครั้งเดียว ใช้งานได้ตลอด)
                  </p>
                  <h3 className="text-xl font-medium text-gray-800 mb-2">
                    วิธีการชำระเงิน
                  </h3>
                  <ul className="list-none text-gray-700 space-y-2">
                    <li>
                      <i className="fas fa-qrcode text-gray-800 mr-2"></i>
                      สแกน QR Code เพื่อชำระเงิน
                    </li>
                    <li>
                      <i className="fas fa-building-columns text-gray-800 mr-2"></i>
                      ธนาคาร กสิกรไทย
                    </li>
                    <li>
                      <i className="fas fa-user text-gray-800 mr-2"></i>
                      ชื่อบัญชี: นายนิกร ประสมรักษ์
                    </li>
                    <li>
                      <i className="fas fa-credit-card text-gray-800 mr-2"></i>
                      เลขที่บัญชี: 065-1-67229-5
                    </li>
                  </ul>
                </div>
                <div className="flex-shrink-0 flex justify-center md:justify-end items-center">
                  <Image
                    src="/images/qr-code-payment.webp"
                    alt="Payment QR Code"
                    width={240}
                    height={240}
                    className="w-60 h-60 object-contain"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-700 mb-6 border-b-2 border-blue-500 pb-2">
              <i className="fas fa-bell text-blue-500 mr-2"></i>
              แจ้งโอนเงิน
            </h2>
            <p className="text-gray-700 mb-4">
              กรุณาแจ้งโอนเงินผ่านหน้าเว็บไซต์
              โดยเข้าสู่ระบบและทำตามขั้นตอนที่ระบบแนะนำ
            </p>
            <p className="text-gray-700">
              ถ้ายังไม่ได้เป็นสมาชิก กรุณา
              <Link
                href="/register"
                className="text-blue-600 hover:underline ml-1"
              >
                ลงทะเบียน
              </Link>
              ก่อนใช้งาน
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-700 mb-6 border-b-2 border-blue-500 pb-2">
              <i className="fas fa-info-circle text-blue-500 mr-2"></i>
              หมายเหตุสำคัญ
            </h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>หากเปลี่ยนแปลงฮาร์ดแวร์ License Key จะหลุดทันที</li>
              <li>
                ไม่มีค่าใช้จ่ายรายปีหรือรายเดือน
                โปรแกรมซื้อครั้งเดียวใช้งานได้ตลอด
              </li>
              <li>
                หากฮาร์ดดิสก์หรือคอมพิวเตอร์พัง และจำเป็นต้องเปลี่ยน
                โปรดติดต่อทีมงานก่อน
              </li>
              <li>หากต้องเปลี่ยนคอมพิวเตอร์ใหม่ จะต้องซื้อโปรแกรมใหม่</li>
              <li>อัพเดทโปรแกรมเวอร์ชั่นใหม่ ฟรี ตลอดอายุการใช้งาน</li>
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
};

export default DownloadPage;
