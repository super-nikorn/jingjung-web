"use client";
import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [redirectUrl, setRedirectUrl] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      console.log('Login successful:', cred.user.email);
      
      // Login สำเร็จ redirect ไปหน้า user เสมอ
      const targetUrl = '/userpage';
      console.log('Should redirect to:', targetUrl);
      
      setRedirectUrl(targetUrl);
      setLoginSuccess(true);
      setLoading(false);
      
    } catch (err: any) {
      console.error('Login error:', err);
      setError('อีเมลหรือรหัสผ่านไม่ถูกต้อง');
      setLoading(false);
    }
  };

  const handleRedirect = () => {
    console.log('Manual redirect to:', redirectUrl);
    window.location.href = redirectUrl;
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded shadow">
      <h2 className="text-2xl font-bold mb-6 text-center">เข้าสู่ระบบ</h2>
      
      {loginSuccess ? (
        <div className="text-center space-y-4">
          <div className="text-green-600 font-semibold">✅ เข้าสู่ระบบสำเร็จ!</div>
          <button 
            onClick={handleRedirect}
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
          >
            ไปยังหน้าหลัก →
          </button>
        </div>
      ) : (
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full border px-3 py-2 rounded"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border px-3 py-2 rounded"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          {error && <div className="text-red-500 text-sm">{error}</div>}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            disabled={loading}
          >
            {loading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
          </button>
        </form>
      )}
      
      <div className="mt-4 text-center">
        <p className="text-gray-600">ยังไม่มีบัญชี? <a href="/register" className="text-blue-600 hover:underline">สมัครสมาชิก</a></p>
      </div>
    </div>
  );
}
