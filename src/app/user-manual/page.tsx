"use client";

import React, { useState } from 'react';
import "@fortawesome/fontawesome-free/css/all.min.css";
import Image from 'next/image';

export default function UserManualPage() {
  const manualGroups = [
    {
      key: 'group1',
      label: 'เริ่มต้นใช้งานโปรแกรม',
      steps: [
        { id: '1.0', desc: 'เปิดหน้าจอจัดการ License' },
        { id: '1.1', desc: 'ดูสถานะ License ปัจจุบันและข้อมูล Hardware ID' },
        { id: '1.2', desc: 'เปิดใช้งาน License Key ที่ได้รับ' },
        { id: '1.3', desc: 'ดูวิธีการขอซื้อ License และคัดลอก Hardware ID' },
        { id: '1.4', desc: 'กรอกข้อมูลลูกค้าและแนบสลิปการโอนเงิน' },
        { id: '1.5', desc: 'ส่งคำขอ License ออนไลน์และรอการอนุมัติ' },
        { id: '1.6', desc: 'ตรวจสอบสถานะคำขอและติดตามผล' },
      ],
    },
    {
      key: 'group2',
      label: 'หน้าขายสินค้า',
      steps: [
        {
          id: '2.0',
          desc: `เมนูหน้าขายสินค้าแบ่งเป็น 3 ส่วนหลัก: เมนูด้านซ้าย, รายการสินค้า และตะกร้าสินค้า/สรุปยอด
          ใช้ช่องค้นหาเพื่อค้นหาสินค้าด้วยชื่อ รหัส หรือสแกนบาร์โค้ดแล้วกด Enter เพื่อเพิ่มสินค้าลงตะกร้า กรองหมวดหมู่ และใช้คีย์ลัด Ctrl+F/F2 โฟกัสค้นหา, F12 เปิดหน้าชำระเงิน`,
        },
        {
          id: '2.1',
          desc: 'ในหน้าชำระเงิน เลือกวิธีชำระเงิน (เงินสด/โอนเงิน) กรอกจำนวนเงินที่รับ หรือกด F11 รับเงินพอดี สามารถเลือกพิมพ์ใบเสร็จหรือดูตัวอย่างก่อนยืนยัน แล้วคลิกปุ่มชำระเงินเพื่อบันทึกและพิมพ์ใบเสร็จ',
        },
      ],
    },
    {
      key: 'group3',
      label: 'จัดการสินค้า',
      steps: [
        {
          id: '3.0',
          desc: 'เปิดหน้าจอ "จัดการสินค้า" แล้วคลิกปุ่ม "เพิ่มสินค้า" เพื่อเข้าสู่ฟอร์มเพิ่มสินค้าใหม่',
        },
        {
          id: '3.1',
          desc: 'กรอกข้อมูลสินค้าหลัก เช่น รหัสสินค้า (ต้องไม่ซ้ำ), ชื่อสินค้า (ไทย/อังกฤษ), หมวดหมู่, ผู้จำหน่าย, หน่วย, ราคาทุน, ราคาขาย, จำนวนปัจจุบัน, สต็อกต่ำสุด/สูงสุด และสถานะการใช้งาน สามารถอัปโหลดหรือเปลี่ยนรูปภาพสินค้าได้',
        },
        {
          id: '3.2',
          desc: 'การแก้ไขสินค้า: คลิกปุ่ม "แก้ไข" ที่แถวสินค้าที่ต้องการ ระบบจะแสดงข้อมูลเดิมในฟอร์ม สามารถแก้ไขข้อมูลและบันทึกได้ทันที',
        },
        {
          id: '3.3',
          desc: 'การลบสินค้า: หากสินค้านั้นไม่มีประวัติการขาย สามารถลบออกจากระบบได้ทันที แต่ถ้าสินค้ามีประวัติการขาย โปรแกรมจะไม่ลบข้อมูล แต่จะปิดการใช้งานสินค้าแทน (สถานะ "ปิดใช้งาน") สินค้านี้จะไม่สามารถนำมาขายได้อีก',
        },
        {
          id: '3.4',
          desc: 'หน้าเพิ่มหมวดหมู่สินค้า: สามารถเข้าจากเมนู "หมวดหมู่สินค้า" แล้วคลิกปุ่ม "เพิ่มหมวดหมู่" จะมีฟอร์มให้กรอกชื่อหมวดหมู่ (ไทย/อังกฤษ) และรายละเอียดเพิ่มเติม',
        },
        {
          id: '3.5',
          desc: 'ข้อมูลที่จำเป็นในหมวดหมู่สินค้า: ต้องกรอกชื่อหมวดหมู่ (ภาษาไทย) อย่างน้อย 1 ช่อง ส่วนชื่อภาษาอังกฤษและรายละเอียดเป็นข้อมูลเสริม',
        },
        {
          id: '3.6',
          desc: 'ตัวอย่างการพิมพ์บาร์โค้ด: หลังเพิ่มสินค้าสำเร็จ สามารถเลือกสินค้าที่ต้องการแล้วคลิกปุ่ม "พิมพ์บาร์โค้ด" เพื่อพิมพ์สติ๊กเกอร์บาร์โค้ดสำหรับติดที่ตัวสินค้า',
        },
      ],
    },
    {
      key: 'group4',
      label: 'แดชบอร์ด | รายงานต่างๆ',
      steps: [
        {
          id: '4.0',
          desc: 'แดชบอร์ด: แสดงภาพรวมข้อมูลสำคัญ เช่น ยอดขายวันนี้ จำนวนรายการขาย สินค้าคงเหลือ และสถิติอื่น ๆ เพื่อให้ผู้ใช้งานหรือผู้ดูแลระบบเห็นสถานะธุรกิจแบบเรียลไทม์ สามารถคลิกดูรายละเอียดแต่ละส่วนได้',
        },
        {
          id: '4.1',
          desc: 'รายงานยอดขายรายวัน: แสดงรายการขายทั้งหมดในแต่ละวัน พร้อมยอดรวม สามารถกรองตามวันที่ต้องการ ดูรายละเอียดแต่ละบิล และส่งออกข้อมูลเป็นไฟล์ Excel หรือ PDF ได้',
        },
        {
          id: '4.2',
          desc: 'หน้าสำหรับการพิมพ์ใบเสร็จย้อนหลัง: สามารถค้นหาบิลขายย้อนหลังตามวันที่ เลขที่บิล หรือชื่อลูกค้า แล้วเลือกพิมพ์ใบเสร็จซ้ำได้ เหมาะสำหรับกรณีลูกค้าต้องการใบเสร็จใหม่หรือสูญหาย',
        },
        {
          id: '4.3',
          desc: 'พิมพ์ใบกำกับภาษี: สำหรับร้านค้าที่จด VAT สามารถออกใบกำกับภาษีเต็มรูปแบบให้ลูกค้าได้ โดยกรอกข้อมูลผู้ซื้อและรายละเอียดสินค้า ระบบจะจัดรูปแบบใบกำกับภาษีให้พร้อมพิมพ์',
        },
        {
          id: '4.4',
          desc: 'สร้างใบเสนอราคา: ใช้สำหรับออกใบเสนอราคาสินค้าให้ลูกค้าก่อนตัดสินใจซื้อ สามารถเลือกสินค้าที่ต้องการ กำหนดจำนวนและราคาต่อหน่วย แล้วพิมพ์หรือส่งใบเสนอราคาให้ลูกค้าได้ทันที',
        },
        {
          id: '4.5',
          desc: 'ตัวอย่างใบเสนอราคา: หลังจากสร้างใบเสนอราคาแล้ว ระบบจะแสดงตัวอย่างเอกสารที่มีรายละเอียดสินค้า ราคา รวมถึงข้อมูลร้านค้าและลูกค้า สามารถตรวจสอบความถูกต้องก่อนพิมพ์หรือส่งให้ลูกค้าได้',
        },
      ],
    },
  ];
  // Images available for these steps
  const imageSteps = ['1.0','1.1','1.2','1.3','1.4','1.5','1.6','2.0','2.1','3.0','3.1','3.2','3.3','3.4','3.5','3.6','4.0','4.1','4.2','4.3','4.4','4.5'];
  // State for accordion
  const [openGroup, setOpenGroup] = useState(manualGroups[0].key);
  const selectedGroupData = manualGroups.find((g) => g.key === openGroup);

  return (
    <div className="bg-gray-50 min-h-screen">
      <main className="container mx-auto max-w-7xl px-4 py-8">
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
          <h1 className="text-5xl sm:text-7xl font-bold text-center text-gray-800 mb-8">
            <i className="fas fa-book-open text-blue-500 mr-2"></i>
            คู่มือการใช้งานโปรแกรม
          </h1>
          <p className="text-gray-700 text-center mb-8">
            แนะนำขั้นตอนการใช้งาน JingJung-POS สำหรับผู้ใช้งานมืออาชีพ
          </p>

          {/* Layout: Sidebar + Content */}
          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar Navigation */}
            <nav className="md:w-1/4 w-full mb-4 md:mb-0">
              <ul className="space-y-2">
                {manualGroups.map((group) => (
                  <li key={group.key}>
                    <button
                      onClick={() => setOpenGroup(group.key)}
                      className={`w-full flex items-center gap-2 px-4 py-3 rounded-lg transition-colors duration-200 text-left
                        ${openGroup === group.key ? 'bg-blue-100 text-blue-700 font-bold shadow border-l-4 border-blue-500' : 'bg-gray-100 text-gray-800 hover:bg-blue-50'}`}
                    >
                      <i className={`fas ${openGroup === group.key ? 'fa-folder-open' : 'fa-folder'} ${openGroup === group.key ? 'text-blue-500' : 'text-yellow-500'}`}></i>
                      <span>{group.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Content Area */}
            <section className="flex-1 space-y-8">
              {selectedGroupData && (
                <>
                  <h2 className="text-3xl font-semibold text-gray-800 mb-4">{selectedGroupData.label}</h2>
                  {selectedGroupData.steps.map((step) => (
                    <div key={step.id} className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-lg">
                      {imageSteps.includes(step.id) && (
                        <Image
                          src={`/images/use-program/${step.id}.png`}
                          alt={step.desc}
                          width={1200}
                          height={800}
                          className="w-full rounded-lg shadow-md object-contain"
                        />
                      )}
                      {/* Description under image */}
                      <p className="mt-4 text-gray-700 text-lg whitespace-pre-line">{step.desc}</p>
                    </div>
                  ))}
                </>
              )}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}