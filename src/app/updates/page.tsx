// หน้าแสดงข่าวสารและอัปเดตเบื้องต้นของโปรแกรม JingJung-POS
const updates = [
  { date: '2025-08-01', version: 'v1.0', title: 'เปิดตัว JingJung-POS V1.0', desc: 'ระบบขายสินค้าพื้นฐาน: ขาย, คำนวณภาษี, พิมพ์ใบเสร็จ, ติดตามสต็อก' },
  { date: '2025-08-05', version: 'v1.1', title: 'เพิ่มฟีเจอร์จัดการหมวดหมู่สินค้า', desc: 'สร้างและแก้ไขหมวดหมู่สินค้า เพื่อการจัดกลุ่มและค้นหาที่ง่ายขึ้น' },
  { date: '2025-08-10', version: 'v1.2', title: 'ปรับปรุงการค้นหาสินค้า', desc: 'ค้นหาสินค้ารวดเร็วขึ้น รองรับบาร์โค้ดและชื่อสินค้า' }
];

export default function UpdatesPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <main className="container mx-auto max-w-7xl px-4">
        <h1 className="text-3xl font-bold text-center mb-6">ข่าวสารและอัปเดต JingJung-POS</h1>
        <ul className="space-y-4">
          {updates.map(({ date, version, title, desc }) => (
            <li key={version} className="bg-white p-4 rounded shadow-sm border-l-4 border-blue-500">
              <div className="flex justify-between text-sm text-gray-500 mb-1">
                <span>{date}</span>
                <span>{version}</span>
              </div>
              <h2 className="font-semibold text-gray-800">{title}</h2>
              <p className="text-gray-700 mt-1">{desc}</p>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
