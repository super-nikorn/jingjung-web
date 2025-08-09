# POS System - ระบบขายหน้าร้าน

โปรเจค Next.js + TypeScript + TailwindCSS + Firebase สำหรับระบบ POS ที่ครบครัน

## ฟีเจอร์หลัก

- 🔐 **Firebase Authentication** - ระบบผู้ใช้ที่ปลอดภัย
- 📊 **Firebase Firestore** - ฐานข้อมูล Real-time
- 🎨 **TailwindCSS** - UI ที่สวยงามและ Responsive
- 🛡️ **HWID Security** - ระบบความปลอดภัยด้วย Hardware ID
- 🔑 **License Management** - จัดการลิขสิทธิ์การใช้งาน
- 👑 **Admin Panel** - แผงควบคุมสำหรับผู้ดูแลระบบ

## โครงสร้างหน้าเว็บ

### สำหรับผู้ใช้ทั่วไป
- `/` - หน้าแรก (Home Page)
- `/register` - ลงทะเบียนสมาชิก
- `/login` - เข้าสู่ระบบ
- `/userpage` - หน้าผู้ใช้ (กรอก HWID, ดู License Key)

### สำหรับแอดมิน
- `/adminpage` - หน้าผู้ดูแลระบบ (จัดการผู้ใช้, มอบ License Key)

## การติดตั้งและใช้งาน

### 1. ติดตั้ง Dependencies
```bash
npm install
```

### 2. ตั้งค่า Firebase
1. สร้างโปรเจค Firebase ใหม่
2. เปิดใช้งาน Authentication (Email/Password)
3. เปิดใช้งาน Firestore Database
4. คัดลอกค่า config มาใส่ในไฟล์ `.env.local`

### 3. ไฟล์ .env.local
```bash
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

### 4. กำหนดแอดมิน
แก้ไขไฟล์ `src/context/AuthContext.tsx` บรรทัดที่ 12:
```typescript
export const ADMIN_EMAIL = 'your-admin@email.com';
```

### 5. เริ่มใช้งาน
```bash
npm run dev
```

เปิด [http://localhost:3000](http://localhost:3000) ในเบราว์เซอร์

## การใช้งานระบบ

### สำหรับผู้ใช้ทั่วไป
1. สมัครสมาชิกที่หน้า Register
2. เข้าสู่ระบบที่หน้า Login
3. ไปที่หน้า User Page เพื่อ:
   - กรอก HWID (Hardware ID)
   - ดู License Key ที่ได้รับจากแอดมิน
   - ออกจากระบบ

### สำหรับแอดมิน
1. สมัครสมาชิกด้วยอีเมลที่กำหนดไว้ใน `ADMIN_EMAIL`
2. เข้าสู่ระบบ → จะไปหน้า Admin Page อัตโนมัติ
3. สามารถ:
   - ดูรายการผู้ใช้ทั้งหมด
   - ดู HWID และ License Key ของแต่ละคน
   - มอบ License Key ให้ผู้ใช้
   - ออกจากระบบ

## โครงสร้างโปรเจค

```
src/
├── app/
│   ├── page.tsx              # หน้าแรก (Landing Page)
│   ├── login/page.tsx        # หน้าเข้าสู่ระบบ
│   ├── register/page.tsx     # หน้าลงทะเบียน
│   ├── userpage/page.tsx     # หน้าผู้ใช้
│   ├── adminpage/page.tsx    # หน้าแอดมิน
│   ├── layout.tsx            # Layout หลัก
│   └── globals.css           # CSS หลัก
├── components/
│   └── Nav.tsx               # Navigation Bar
├── context/
│   └── AuthContext.tsx       # จัดการ Authentication
├── lib/
│   └── firebase.ts           # การตั้งค่า Firebase
└── middleware.ts             # Middleware สำหรับปกป้องเส้นทาง
```

## เทคโนโลยีที่ใช้

- **Next.js 15** - React Framework
- **TypeScript** - Type Safety
- **TailwindCSS** - Utility-first CSS
- **Firebase Auth** - Authentication
- **Firebase Firestore** - Database
- **React Context** - State Management

## การ Deploy

### Vercel (แนะนำ)
1. เชื่อมต่อ GitHub repository กับ Vercel
2. เพิ่ม Environment Variables ใน Vercel Dashboard
3. Deploy อัตโนมัติ

### อื่นๆ
ระบบรองรับการ deploy บน platform ใดก็ได้ที่รองรับ Next.js

## ข้อมูลเพิ่มเติม

- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)

## License

MIT License - ใช้งานได้อย่างอิสระ
