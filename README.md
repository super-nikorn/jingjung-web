# Jingjung Com (จิงจัง คอม)

เว็บแอปพลิเคชันสำหรับจัดการระบบ POS และการลงทะเบียน License พัฒนาโดยใช้ Next.js, React, Tailwind CSS และ Firebase รองรับทั้งผู้ใช้งานทั่วไปและผู้ดูแลระบบ พร้อมคู่มือการใช้งานแบบมืออาชีพในตัวแอป

## ฟีเจอร์หลัก

- **ระบบยืนยันตัวตน** ด้วย Firebase Authentication
- **การจัดการข้อมูลผู้ใช้** ใน Firestore (users collection)
- **การแยกบทบาท** ผู้ใช้ทั่วไป/ผู้ดูแลระบบ (Admin)
- **ระบบ License**: ขอซื้อ, เปิดใช้งาน, ตรวจสอบสถานะ License
- **ระบบขายสินค้า**: เพิ่ม/แก้ไข/ลบสินค้า, จัดการหมวดหมู่, พิมพ์บาร์โค้ด
- **คู่มือการใช้งาน**: มีหน้า "คู่มือการใช้งานโปรแกรม" พร้อมภาพประกอบและคำอธิบายละเอียด (sidebar navigation)

## โครงสร้างหน้าหลัก

- **หน้าหลัก**: ข้อมูลแนะนำและลิงก์สำคัญ
- **เข้าสู่ระบบ / ลงทะเบียน**: สำหรับผู้ใช้ทั่วไป
- **เข้าสู่ระบบผู้ดูแลระบบ**: สำหรับแอดมินครับ
- **แดชบอร์ดผู้ใช้**: ดูและอัปเดตข้อมูลส่วนตัว
- **แดชบอร์ดผู้ดูแลระบบ**: จัดการข้อมูลผู้ใช้และระบบ
- **หน้าขายสินค้า**: ค้นหา/ขายสินค้า, ชำระเงิน, ดูสต็อก
- **หน้าจัดการสินค้า**: เพิ่ม/แก้ไข/ลบสินค้า, จัดการหมวดหมู่, พิมพ์บาร์โค้ด
- **หน้าคู่มือการใช้งาน**: คู่มือแบบ sidebar เลือกหัวข้อได้

## คู่มือการใช้งาน (User Manual)

- **เริ่มต้นใช้งานโปรแกรม**: วิธีขอ License, เปิดใช้งาน, ตรวจสอบสถานะ
- **หน้าหลักและหน้าขายสินค้า**: การใช้งานหน้าขาย, การชำระเงิน
- **เพิ่ม/แก้ไข/ลบสินค้า**: วิธีเพิ่มสินค้าใหม่, แก้ไข, ลบ (พร้อม logic การปิดการใช้งานหากมีประวัติขาย)
- **หมวดหมู่สินค้า**: การเพิ่มหมวดหมู่, ข้อมูลที่จำเป็น, ตัวอย่างการพิมพ์บาร์โค้ด
- **ทุกหัวข้อมีภาพประกอบและคำอธิบายละเอียด**

## เทคโนโลยีที่ใช้

- **Frontend**: Next.js, React, Tailwind CSS
- **Backend**: Firebase Authentication, Firestore
- **UI**: Tailwind CSS, FontAwesome

## วิธีติดตั้ง

1. โคลนโปรเจกต์:
   ```bash
   git clone https://github.com/super-nikorn/jingjung-com-v1.git
   cd jingjung-com-v1
   ```
2. ติดตั้ง dependencies:
   ```bash
   npm install
   ```
3. สร้างไฟล์ `.env.local` และเพิ่มค่า Firebase:
   ```
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```
4. รันเซิร์ฟเวอร์สำหรับพัฒนา:
   ```bash
   npm run dev
   ```
5. เปิด [http://localhost:3000](http://localhost:3000)

## กฎความปลอดภัยของ Firestore

```json
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## โครงสร้างโฟลเดอร์

```
src/
├── app/
│   ├── page.tsx              # หน้าหลัก
│   ├── login/                # หน้าเข้าสู่ระบบ
│   ├── register/             # หน้าลงทะเบียน
│   ├── admin-login/          # หน้าเข้าสู่ระบบผู้ดูแลระบบ
│   ├── userpage/             # แดชบอร์ดผู้ใช้
│   ├── adminpage/            # แดชบอร์ดผู้ดูแลระบบ
│   ├── user-manual/          # คู่มือการใช้งาน (sidebar)
│   ├── download/             # หน้าดาวน์โหลด
│   ├── my-product/           # หน้าสินค้าของฉัน
│   ├── updates/              # อัปเดตโปรแกรม
├── components/               # คอมโพเนนต์ UI
├── context/                  # Auth context
├── lib/                      # Firebase config
```

## การร่วมพัฒนา

ยินดีต้อนรับการร่วมพัฒนา! โปรด fork โปรเจกต์และส่ง pull request

## License

MIT License
