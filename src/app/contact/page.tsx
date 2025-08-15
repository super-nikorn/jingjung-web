"use client";

import React from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Image from "next/image";

const ContactPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <main className="container mx-auto max-w-7xl px-4 py-8">
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
          <h1 className="text-5xl sm:text-7xl font-bold text-center text-gray-800 mb-8">
            <i className="fas fa-phone-alt text-blue-500 mr-3"></i>ติดต่อเรา
          </h1>

          <section className="mb-10">
            <p className="text-gray-700 text-lg mb-2 text-center">
              หากคุณมีคำถาม ข้อเสนอแนะ หรือพบปัญหาในการใช้งานโปรแกรม POS ของเรา
              <br />
              สามารถติดต่อเราได้ทุกวัน ตั้งแต่เวลา{" "}
              <span className="font-semibold">09:00 – 19:00 น.</span>
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 mt-6">
              <div className="flex flex-col items-center">
                <div className="flex items-center mb-2">
                  <i className="fas fa-phone text-green-500 text-2xl mr-2"></i>
                  <span className="text-xl font-semibold text-gray-800">
                    080-309-4578
                  </span>
                </div>
                <div className="flex items-center mb-2">
                  <i className="fab fa-line text-green-600 text-2xl mr-2"></i>
                  <span className="text-lg text-gray-800">
                    Line ID :{" "}
                    <span className="font-semibold">
                      (สแกน QR Code ด้านล่าง)
                    </span>
                  </span>
                </div>
                <Image
                  src="/images/idLine-contact.webp"
                  alt="QR Code Line"
                  width={200}
                  height={200}
                  className="w-50 h-50 object-contain rounded-md border border-gray-200 bg-white shadow mt-2"
                />
              </div>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-3xl font-bold text-gray-700 mb-6 border-b-2 border-blue-500 pb-2 flex items-center">
              <i className="fas fa-tools text-blue-500 mr-3"></i>บริการช่วยเหลือ
              (Remote Support)
            </h2>
            <p className="text-gray-700 mb-4">
              เรามีบริการช่วยเหลือระยะไกล
              เพื่อแก้ไขปัญหาและอัปเดตระบบอย่างรวดเร็ว
              <br />
              รองรับหลายโปรแกรม Remote ยอดนิยม
              กดลิงก์ด้านล่างเพื่อติดตั้งโปรแกรมที่คุณสะดวก
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="https://anydesk.com/th/downloads/windows"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-blue-500 hover:bg-blue-600 text-white px-5 py-3 rounded-lg font-semibold text-lg transition"
              >
                <i className="fas fa-download mr-2"></i> ดาวน์โหลด AnyDesk
              </a>
              <a
                href="https://ultraviewer.net/th/UltraViewer_setup.exe"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-lg font-semibold text-lg transition"
              >
                <i className="fas fa-download mr-2"></i> ดาวน์โหลด UltraViewer
              </a>
              <a
                href="https://download.teamviewer.com/download/TeamViewer_Setup.exe"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-gray-700 hover:bg-gray-800 text-white px-5 py-3 rounded-lg font-semibold text-lg transition"
              >
                <i className="fas fa-download mr-2"></i> ดาวน์โหลด TeamViewer
              </a>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-700 mb-6 border-b-2 border-blue-500 pb-2 flex items-center">
              <i className="fas fa-lightbulb text-yellow-400 mr-3"></i>
              เกี่ยวกับโปรแกรมของเรา
            </h2>
            <p className="text-gray-700 mb-2">
              พัฒนาและปรับปรุงโดยทีมงานของเราเอง
              เพื่อให้ใช้งานได้จริงในชีวิตประจำวัน
              <br />
              พร้อมรับ Feedback
              จากผู้ใช้เพื่อนำไปปรับปรุงและอัปเดตฟีเจอร์ใหม่อย่างต่อเนื่อง
            </p>
            <p className="text-gray-700">
              มุ่งเน้นให้ใช้งานง่าย เสถียร และตอบโจทย์ธุรกิจของคุณ
            </p>
          </section>
        </div>
      </main>
    </div>
  );
};

export default ContactPage;
