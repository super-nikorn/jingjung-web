'use client';

import React from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';

const MyProductPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <main className="container mx-auto max-w-7xl px-4 py-8">
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
          <h1 className="text-5xl sm:text-7xl font-bold text-center text-gray-800 mb-8">
            JingJung-POS
          </h1>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-700 mb-6 border-b-2 border-blue-500 pb-2">
              <i className="fas fa-star text-blue-500 mr-3"></i>
              คุณสมบัติหลัก
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Sales */}
              <div className="bg-gray-100 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  <i className="fas fa-cash-register text-green-500 mr-2"></i>
                  การขาย (Sales)
                </h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>หน้าต่างขายที่ใช้งานง่าย</li>
                  <li>รองรับหลายวิธีการชำระเงิน</li>
                  <li>คำนวณส่วนลดและภาษี</li>
                  <li>พิมพ์ใบเสร็จและใบกำกับภาษี</li>
                </ul>
              </div>

              {/* Inventory */}
              <div className="bg-gray-100 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  <i className="fas fa-boxes-stacked text-orange-500 mr-2"></i>
                  การจัดการสินค้า (Inventory)
                </h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>ฐานข้อมูลสินค้า</li>
                  <li>ระบบบาร์โค้ดล้ำสมัย</li>
                  <li>ติดตามสต็อก</li>
                  <li>หมวดหมู่สินค้า</li>
                </ul>
              </div>

              {/* Customer Management */}
              <div className="bg-gray-100 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  <i className="fas fa-users text-purple-500 mr-2"></i>
                  การจัดการลูกค้า (Customer)
                </h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>ฐานข้อมูลลูกค้า</li>
                  <li>ระบบสะสมแต้ม</li>
                  <li>ส่วนลดพิเศษ</li>
                </ul>
              </div>

              {/* Reports & Analytics */}
              <div className="bg-gray-100 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  <i className="fas fa-chart-pie text-red-500 mr-2"></i>
                  รายงานและการวิเคราะห์
                </h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>รายงานยอดขาย</li>
                  <li>รายงานสินค้า</li>
                  <li>รายงานกำไร-ขาดทุน</li>
                </ul>
              </div>

              {/* System Management */}
              <div className="bg-gray-100 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  <i className="fas fa-cogs text-gray-500 mr-2"></i>
                  การจัดการระบบ (System)
                </h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>จัดการผู้ใช้</li>
                  <li>ตั้งค่าบริษัท</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-700 mb-6 border-b-2 border-blue-500 pb-2">
              <i className="fas fa-rocket text-blue-500 mr-3"></i>
              การติดตั้งและใช้งาน
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {/* System Requirements */}
              <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  <i className="fas fa-desktop text-blue-600 mr-2"></i>
                  ความต้องการของระบบ
                </h3>
                <ul className="text-gray-700 space-y-2">
                  <li><strong>OS:</strong> Windows 10/11, macOS 10.15+, Linux</li>
                  <li><strong>RAM:</strong> 4GB ขั้นต่ำ (แนะนำ 8GB)</li>
                  <li><strong>Storage:</strong> พื้นที่ว่าง 1GB</li>
                  <li><strong>Node.js:</strong> 18.0+ (สำหรับ development)</li>
                </ul>
              </div>

              {/* Installation */}
              <div className="bg-green-50 border border-green-200 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  <i className="fas fa-download text-green-600 mr-2"></i>
                  การติดตั้งสำหรับผู้ใช้งาน
                </h3>
                <ol className="list-decimal list-inside text-gray-700 space-y-2">
                  <li><strong>ดาวน์โหลด</strong> installer จาก Releases page</li>
                  <li><strong>รัน</strong> ไฟล์ติดตั้ง และทำตามขั้นตอน</li>
                  <li><strong>เปิดโปรแกรม</strong> JingJung-POS จากเดสก์ท็อป</li>
                  <li><strong>สร้างผู้ใช้แรก</strong> และเริ่มใช้งาน</li>
                </ol>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default MyProductPage;
