"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const [secretKey, setSecretKey] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const adminSecretKey = process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY;
      
      if (secretKey === adminSecretKey) {
        // สร้าง admin session
        localStorage.setItem('admin_session', 'true');
        localStorage.setItem('admin_login_time', Date.now().toString());
        
        // Redirect to admin page
        window.location.href = '/adminpage';
      } else {
        setError('รหัสลับไม่ถูกต้อง');
      }
    } catch (err: any) {
      setError('เกิดข้อผิดพลาด');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded shadow mt-20">
      <h2 className="text-2xl font-bold mb-6 text-center text-red-600">🔐 Admin Login</h2>
      <p className="text-gray-600 text-sm mb-6 text-center">สำหรับผู้ดูแลระบบเท่านั้น</p>
      
      <form onSubmit={handleAdminLogin} className="space-y-4">
        <input
          type="password"
          placeholder="รหัสลับของ Admin"
          className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
          value={secretKey}
          onChange={e => setSecretKey(e.target.value)}
          required
        />
        {error && <div className="text-red-500 text-sm">{error}</div>}
        <button
          type="submit"
          className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 transition-colors"
          disabled={loading}
        >
          {loading ? 'กำลังตรวจสอบ...' : 'เข้าสู่ระบบ Admin'}
        </button>
      </form>
      
      <div className="mt-4 text-center">
        <a href="/login" className="text-blue-600 hover:underline text-sm">← กลับไปหน้า Login ทั่วไป</a>
      </div>
    </div>
  );
}
