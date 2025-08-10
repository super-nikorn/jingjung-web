# จิงจัง คอม (Jingjung Com)

เว็บแอปพลิเคชันง่าย ๆ ที่พัฒนาด้วย Next.js และ Firebase โดยมีระบบการยืนยันตัวตนและการจัดการข้อมูลใน Firestore รองรับการใช้งานทั้งผู้ใช้ทั่วไปและผู้ดูแลระบบ (Admin) โดยมีหน้าต่าง ๆ ดังนี้:

- **หน้าหลัก**: หน้าแรกของเว็บไซต์
- **เข้าสู่ระบบ**: สำหรับผู้ใช้ที่ลงทะเบียนแล้ว
- **ลงทะเบียน**: สำหรับผู้ใช้ใหม่ที่ต้องการสร้างบัญชี
- **เข้าสู่ระบบผู้ดูแลระบบ**: สำหรับผู้ดูแลระบบเพื่อเข้าถึงแดชบอร์ด
- **แดชบอร์ดผู้ใช้**: สำหรับผู้ใช้ทั่วไปเพื่อดูและอัปเดตข้อมูลของตนเอง
- **แดชบอร์ดผู้ดูแลระบบ**: สำหรับผู้ดูแลระบบเพื่อจัดการข้อมูลผู้ใช้

## คุณสมบัติเด่น

- **การยืนยันตัวตน**: ใช้ Firebase Authentication เพื่อความปลอดภัย
- **การเข้าถึงตามบทบาท**: แยกบทบาทระหว่างผู้ใช้ทั่วไปและผู้ดูแลระบบ
- **การจัดการข้อมูลใน Firestore**: เก็บข้อมูลผู้ใช้ในคอลเลกชันเดียว (`users`)
- **แดชบอร์ดผู้ดูแลระบบ**: แสดงเฉพาะผู้ใช้ทั่วไป ไม่รวมผู้ดูแลระบบ
- **การส่ง HWID**: ผู้ใช้สามารถส่ง Hardware ID (HWID) ได้
- **กฎความปลอดภัยของ Firestore**: ป้องกันข้อมูลและควบคุมการเข้าถึงตามบทบาท

## เทคโนโลยีที่ใช้

- **Frontend**: Next.js, React, Tailwind CSS
- **Backend**: Firebase Authentication, Firestore
- **การออกแบบ**: Tailwind CSS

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

3. สร้างไฟล์ `.env.local` ในโฟลเดอร์หลัก และเพิ่มการตั้งค่า Firebase ของคุณ:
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

5. เปิด [http://localhost:3000](http://localhost:3000) ในเบราว์เซอร์ของคุณ

## กฎความปลอดภัยของ Firestore

แอปนี้ใช้กฎความปลอดภัยของ Firestore ดังนี้เพื่อป้องกันข้อมูล:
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
│   ├── page.tsx          # หน้าหลัก
│   ├── login/            # หน้าเข้าสู่ระบบ
│   ├── register/         # หน้าลงทะเบียน
│   ├── admin-login/      # หน้าเข้าสู่ระบบผู้ดูแลระบบ
│   ├── userpage/         # แดชบอร์ดผู้ใช้
│   ├── adminpage/        # แดชบอร์ดผู้ดูแลระบบ
├── components/           # คอมโพเนนต์ที่ใช้ซ้ำได้
├── context/              # บริบทการยืนยันตัวตน
├── lib/                  # การตั้งค่า Firebase
```

## การร่วมพัฒนา

ยินดีต้อนรับการร่วมพัฒนา! โปรด fork โปรเจกต์และส่ง pull request

## ใบอนุญาต

โปรเจกต์นี้อยู่ภายใต้ใบอนุญาต MIT License.
