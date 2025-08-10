# Jingjung System

ระบบจิงจุงพร้อมระบบผู้ใช้และแอดมิน สร้างด้วย Next.js และ Firebase

## ฟีเจอร์

1. **หน้าหลัก** - แสดงข้อมูลทั่วไปของระบบ
2. **หน้า Login** - สำหรับผู้ใช้ที่ลงทะเบียนแล้ว
3. **หน้า Register** - สำหรับลงทะเบียนผู้ใช้ใหม่
4. **หน้า Userpage** - สำหรับผู้ใช้ส่งข้อมูล HWID
5. **หน้า Admin Login** - สำหรับแอดมินเข้าสู่ระบบ
6. **หน้า Admin Dashboard** - สำหรับแอดมินจัดการข้อมูล

## การทำงาน

### สำหรับผู้ใช้ทั่วไป:
1. เยี่ยมชมหน้าหลักได้โดยไม่ต้องล็อกอิน
2. ลงทะเบียนด้วยอีเมลและรหัสผ่าน (จะได้สถานะ "user" โดยอัตโนมัติ)
3. หลังลงทะเบียนสำเร็จให้ไปหน้า login
4. เมื่อ login แล้วจะไปหน้า userpage
5. ในหน้า userpage สามารถส่งข้อมูล HWID ได้
6. ข้อมูลจะถูกบันทึกใน collection "jungjungposData"
7. มีปุ่มออกจากระบบ จะกลับไปหน้าหลัก

### สำหรับแอดมิน:
1. เข้าผ่าน URL โดยตรง: localhost:3000/admin-login
2. ใช้ UID ที่กำหนด: 4VMjKFqvPhe9uPJGen4K7LI4VPD3
3. หน้า admin-login และ adminpage จะไม่แสดง Navigation
4. ในหน้า adminpage จะเห็น:
   - ตารางผู้ใช้ทั้งหมด
   - ตารางข้อมูล HWID ที่ส่งมา
   - สถิติต่างๆ
5. มีปุ่มออกจากระบบ

## Collections ใน Firestore

### users
- document ID = UID ของผู้ใช้
- email: string
- role: "user" | "admin"
- hwid: string (เริ่มต้นเป็นค่าว่าง)
- createdAt: timestamp

### jungjungposData
- userId: string (UID ของผู้ใช้)
- email: string
- hwid: string
- timestamp: timestamp
- status: "active"

## Rules ใน Firestore

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      // เจ้าของอ่าน/แก้ไขได้
      allow read, update: if request.auth.uid == userId;

      // สร้างข้อมูลได้ถ้าล็อกอินแล้ว
      allow create: if request.auth != null && request.auth.uid == userId;

      // Admin อ่านได้ทุกคน
      allow read: if request.auth.uid == "4VMjKFqvPhe9uPJGen4K7LI4VPD3";
    }
    
    match /jungjungposData/{docId} {
      // ผู้ใช้เขียนได้ถ้าล็อกอินแล้ว
      allow create: if request.auth != null;
      
      // Admin อ่านได้ทั้งหมด
      allow read: if request.auth.uid == "4VMjKFqvPhe9uPJGen4K7LI4VPD3";
    }
  }
}
```

## การใช้งาน

1. ติดตั้ง dependencies:
```bash
npm install
```

2. ตั้งค่าไฟล์ .env.local:
```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
# ... etc
```

3. เริ่มต้น development server:
```bash
npm run dev
```

4. เปิดเบราว์เซอร์ไปที่ http://localhost:3000

## URL Routes

- `/` - หน้าหลัก
- `/login` - หน้าเข้าสู่ระบบ
- `/register` - หน้าลงทะเบียน
- `/userpage` - หน้าผู้ใช้ (ต้อง login)
- `/admin-login` - หน้าเข้าสู่ระบบแอดมิน
- `/adminpage` - หน้าแอดมิน (ต้อง login ด้วย admin UID)

## เทคโนโลยี

- **Frontend**: Next.js 15 with TypeScript
- **Authentication**: Firebase Auth
- **Database**: Cloud Firestore
- **Styling**: Tailwind CSS
- **Deployment**: Ready for Vercel
