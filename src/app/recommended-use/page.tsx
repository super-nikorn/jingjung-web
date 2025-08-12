'use client';

import React from 'react';
import Image from 'next/image';
import '@fortawesome/fontawesome-free/css/all.min.css';

const RecommendedUsePage = () => {
  const stepsData = [
    { num: 1, desc: 'หน้าเข้าสู่ระบบ กรอก User: admin และ Password: admin123 แล้วกด Login' },
    { num: 2, desc: 'หน้าหลัก - เมนูการขาย (Sales) เพื่อเริ่มสร้างรายการขายใหม่' },
    { num: 3, desc: 'หน้าชำระเงิน - เลือกวิธีชำระเงินและยืนยันการชำระ' },
    { num: 4, desc: 'หน้าแดชบอร์ด (Dashboard) แสดงภาพรวมยอดขายและสถานะสต็อก' },
    { num: 5, desc: 'สรุปยอดขาย - แสดงกราฟและตัวเลขยอดขายรายวัน/เดือน/ปี' },
    { num: 6, desc: 'ประวัติการขาย & รีปริ้น - ค้นหารายการขายที่ผ่านมาและพิมพ์ใบเสร็จซ้ำ' },
    { num: 7, desc: 'ใบกำกับภาษีตัวอย่าง - ดูรูปแบบใบกำกับภาษีที่สามารถพิมพ์ได้' },
    { num: 8, desc: 'สร้างใบเสนอราคา - จัดทำเอกสารเสนอราคาให้กับลูกค้า' },
    { num: 9, desc: 'จัดการสินค้า - เพิ่ม แก้ไข หรือลบข้อมูลสินค้าในระบบ' },
    { num: 10, desc: 'จัดการหมวดหมู่สินค้า - สร้างหรือแก้ไขกลุ่มหมวดหมู่สินค้า' },
    { num: 11, desc: 'พิมพ์บาร์โค้ด - สร้างและพิมพ์บาร์โค้ดสินค้าในรูปแบบต่างๆ' },
    { num: 12, desc: 'เพิ่มผู้ใช้ใหม่ - กำหนดสิทธิ์การเข้าถึงระบบให้กับผู้ใช้แต่ละคน' },
    { num: 13, desc: 'เพิ่มลูกค้าใหม่ - ลงทะเบียนข้อมูลลูกค้าและเริ่มระบบสะสมแต้ม' }
  ];
  return (
    <div className="bg-gray-50 min-h-screen">
      <main className="container mx-auto max-w-7xl px-4 py-8">
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
          <h1 className="text-5xl sm:text-7xl font-bold text-center text-gray-800 mb-8">
            <i className="fas fa-book-open text-blue-500 mr-3"></i>
            แนะนำการใช้งานโปรแกรม
          </h1>
          <p className="text-gray-700 text-lg mb-8 text-center">
            รหัสเข้าโปรแกรม: <span className="font-semibold">User: admin</span> /
            <span className="font-semibold"> Password: admin123</span>
          </p>
          <section className="space-y-12">
            {stepsData.map(({ num, desc }) => (
              <div key={num}>
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  ขั้นตอนที่ {num}
                </h2>
                <Image
                  src={`/images/use-program/${num}.png`}
                  alt={`ขั้นตอนที่ ${num}`}
                  width={600}
                  height={400}
                  className="w-full rounded-lg shadow mb-4"
                />
                <p className="text-gray-700 leading-relaxed">{desc}</p>
              </div>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
};

export default RecommendedUsePage;
