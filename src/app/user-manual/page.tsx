'use client';

import React from 'react';
import Image from 'next/image';
import '@fortawesome/fontawesome-free/css/all.min.css';

const RecommendedUsePage = () => {
  // ขั้นตอนการลงทะเบียน/activate license (1.0-1.8)
  // เฉพาะขั้นตอน 1.0-1.6 ที่มีภาพเท่านั้น
  const licenseSteps = [
    { num: '1.0', desc: 'เปิดโปรแกรมครั้งแรก ระบบจะแสดงหน้าต่างลงทะเบียน License อัตโนมัติ' },
    { num: '1.1', desc: 'ตรวจสอบ Hardware ID ที่แสดงในหน้าต่าง License (ใช้สำหรับขอ License)' },
    { num: '1.2', desc: 'กรอกข้อมูลลูกค้าให้ครบถ้วน เช่น ชื่อ, อีเมล, เบอร์โทรศัพท์' },
    { num: '1.3', desc: 'แนบหลักฐานการชำระเงิน (สลิปโอนเงิน) โดยกดปุ่มเลือกไฟล์' },
    { num: '1.4', desc: 'ตรวจสอบข้อมูลให้ถูกต้อง แล้วกดปุ่ม "ขอ License"' },
    { num: '1.5', desc: 'รอเจ้าหน้าที่ตรวจสอบและส่ง License Key ให้ทางอีเมลที่ลงทะเบียนไว้' },
    { num: '1.6', desc: 'เมื่อได้รับ License Key ให้นำมากรอกในช่อง "License Key"' },
  ];

  // ขั้นตอนการใช้งานทั่วไป (ต่อจากเดิม)
  const stepsData = [
    { num: 2, desc: 'หน้าเข้าสู่ระบบ กรอก User: admin และ Password: admin123 แล้วกด Login' },
    { num: 3, desc: 'หน้าหลัก - เมนูการขาย (Sales) เพื่อเริ่มสร้างรายการขายใหม่' },
    { num: 4, desc: 'หน้าชำระเงิน - เลือกวิธีชำระเงินและยืนยันการชำระ' },
    { num: 5, desc: 'หน้าแดชบอร์ด (Dashboard) แสดงภาพรวมยอดขายและสถานะสต็อก' },
    { num: 6, desc: 'สรุปยอดขาย - แสดงกราฟและตัวเลขยอดขายรายวัน/เดือน/ปี' },
    { num: 7, desc: 'ประวัติการขาย & รีปริ้น - ค้นหารายการขายที่ผ่านมาและพิมพ์ใบเสร็จซ้ำ' },
    { num: 8, desc: 'ใบกำกับภาษีตัวอย่าง - ดูรูปแบบใบกำกับภาษีที่สามารถพิมพ์ได้' },
    { num: 9, desc: 'สร้างใบเสนอราคา - จัดทำเอกสารเสนอราคาให้กับลูกค้า' },
    { num: 10, desc: 'จัดการสินค้า - เพิ่ม แก้ไข หรือลบข้อมูลสินค้าในระบบ' },
    { num: 11, desc: 'จัดการหมวดหมู่สินค้า - สร้างหรือแก้ไขกลุ่มหมวดหมู่สินค้า' },
    { num: 12, desc: 'พิมพ์บาร์โค้ด - สร้างและพิมพ์บาร์โค้ดสินค้าในรูปแบบต่างๆ' },
    { num: 13, desc: 'เพิ่มผู้ใช้ใหม่ - กำหนดสิทธิ์การเข้าถึงระบบให้กับผู้ใช้แต่ละคน' },
    { num: 14, desc: 'เพิ่มลูกค้าใหม่ - ลงทะเบียนข้อมูลลูกค้าและเริ่มระบบสะสมแต้ม' }
  ];
  return (
    <div className="bg-gradient-to-br from-blue-50 to-white min-h-screen py-8">
      <main className="container mx-auto max-w-7xl px-4">
        <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-2xl border border-blue-100">
          <header className="mb-10">
            <h1 className="text-4xl sm:text-6xl font-extrabold text-center text-blue-800 mb-4 tracking-tight drop-shadow">
              <i className="fas fa-book-open text-blue-500 mr-3"></i>
              คู่มือการใช้งาน JingJung POS
            </h1>
            <p className="text-gray-600 text-lg text-center max-w-2xl mx-auto">
              ศูนย์รวมขั้นตอนการเริ่มต้นใช้งานระบบ ตั้งแต่การลงทะเบียน License จนถึงการใช้งานฟีเจอร์ต่าง ๆ อย่างมืออาชีพ
            </p>
            <div className="flex justify-center mt-4">
              <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-base font-semibold shadow">
                <i className="fas fa-user-shield mr-2"></i>
                รหัสเข้าโปรแกรม: <span className="font-bold">User: admin</span> / <span className="font-bold">Password: admin123</span>
              </span>
            </div>
          </header>

          {/* ขั้นตอนการลงทะเบียน/activate license */}
          <section className="mb-20">
            <h2 className="text-2xl sm:text-3xl font-bold text-blue-700 mb-10 text-center flex items-center justify-center gap-2">
              <i className="fas fa-key text-blue-500"></i>
              คู่มือการลงทะเบียนและเปิดใช้งาน License
            </h2>
            {/* Stepper แบบ grid card ทันสมัย */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {licenseSteps.map(({ num, desc }) => (
                <div key={num} className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-2xl shadow-lg flex flex-col items-center p-8 h-full transition-transform hover:scale-[1.02]">
                  <div className="flex flex-col items-center mb-6">
                    <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-3xl font-bold shadow mb-3">
                      {num}
                    </div>
                    <span className="text-xl font-semibold text-blue-900 text-center">ขั้นตอนที่ {num}</span>
                  </div>
                  <div className="w-full flex-1 flex flex-col items-center justify-center mb-4">
                    <div className="bg-white border border-dashed border-gray-200 rounded-lg overflow-hidden flex items-center justify-center min-h-[260px] w-full mb-4">
                      <Image
                        src={`/images/use-program/${num}.png`}
                        alt={`ขั้นตอนที่ ${num}`}
                        width={480}
                        height={270}
                        className="w-full h-auto object-contain"
                        style={{maxHeight:'340px'}}
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                        priority={num === '1.0'}
                      />
                    </div>
                    <p className="text-gray-700 text-lg leading-relaxed text-center">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ขั้นตอนการใช้งานทั่วไป */}
          <section className="space-y-12 mt-20">
            <h2 className="text-2xl sm:text-3xl font-bold text-blue-700 mb-8 text-center flex items-center justify-center gap-2">
              <i className="fas fa-book text-blue-500"></i>
              คู่มือการใช้งานโปรแกรมทั่วไป
            </h2>
            <ol className="space-y-10">
              {stepsData.map(({ num, desc }) => (
                <li key={num} className="flex flex-col md:flex-row md:items-center md:gap-8">
                  <div className="flex-shrink-0 w-full md:w-2/5">
                    <div className="bg-gray-50 border border-dashed border-gray-200 rounded-lg overflow-hidden flex items-center justify-center min-h-[220px] md:min-h-[320px]">
                      <Image
                        src={`/images/use-program/${num}.png`}
                        alt={`ขั้นตอนที่ ${num}`}
                        width={520}
                        height={320}
                        className="w-full h-auto object-contain"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                        priority={num === 2}
                      />
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0 md:w-3/5">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="bg-blue-400 text-white rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold shadow">
                        {num}
                      </span>
                      <span className="text-xl font-semibold text-blue-900">ขั้นตอนที่ {num}</span>
                    </div>
                    <p className="text-gray-700 text-lg leading-relaxed">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </main>
    </div>
  );
};

export default RecommendedUsePage;
