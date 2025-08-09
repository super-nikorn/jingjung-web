"use client";
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { signOut } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, updateDoc, getDoc } from 'firebase/firestore';

export default function UserPage() {
  const { user, loading, role } = useAuth();
  const [hwid, setHwid] = useState('');
  const [saved, setSaved] = useState(false);
  const [licenseKey, setLicenseKey] = useState('');
  const router = useRouter();

  useEffect(() => {
    console.log('USERPAGE DEBUG:', { user: user?.email, role, loading, uid: user?.uid });
    
    // Wait for auth to complete loading
    if (loading) {
      console.log('Auth still loading...');
      return;
    }

    // If no user, redirect to login
    if (!user) {
      console.log('No user found, redirecting to login');
      router.push('/login');
      return;
    } 
    
    // If user is admin, redirect to admin panel
    if (role === 'admin') {
      console.log('Admin user detected, redirecting to admin panel');
      router.push('/adminpage');
      return;
    }
    
    // If role is null (still loading role), wait
    if (role === null) {
      console.log('Role still loading...');
      return;
    }
    
    // If regular user, load their data
    if (role === 'user') {
      console.log('Regular user confirmed, staying on userpage');
      // Load user data from Firestore
      const loadUserData = async () => {
        try {
          const docSnap = await getDoc(doc(db, 'users', user.uid));
          if (docSnap.exists()) {
            const userData = docSnap.data();
            setHwid(userData.hwid || '');
            setLicenseKey(userData.licenseKey || '');
            console.log('User data loaded:', userData);
          }
        } catch (error) {
          console.error('Error loading user data:', error);
        }
      };
      loadUserData();
    }
  }, [user, loading, role, router]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    try {
      await updateDoc(doc(db, 'users', user.uid), { hwid });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
      console.log('HWID saved successfully');
    } catch (error) {
      console.error('Error saving HWID:', error);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/');
  };

  if (loading) return <div className="text-center py-10">กำลังโหลดข้อมูลผู้ใช้...</div>;
  if (!user) return <div className="text-center py-10">กรุณาเข้าสู่ระบบใหม่</div>;
  if (role === 'admin') return <div className="text-center py-10">กำลังเปลี่ยนเส้นทางไปยังหน้าแอดมิน...</div>;
  if (role === null) return <div className="text-center py-10">กำลังตรวจสอบสิทธิ์การเข้าถึง...</div>;
  if (role !== 'user') return <div className="text-center py-10">คุณไม่มีสิทธิ์เข้าถึงหน้านี้</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white shadow-lg rounded-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">หน้าผู้ใช้</h1>
            <p className="text-gray-600">ยินดีต้อนรับ: {user.email}</p>
          </div>
          
          {/* ข้อมูลผู้ใช้ */}
          <div className="mb-8 p-6 bg-blue-50 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-blue-900">ข้อมูลผู้ใช้</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium text-gray-700">อีเมล:</span>
                <p className="text-gray-900">{user.email}</p>
              </div>
              <div>
                <span className="font-medium text-gray-700">สถานะ:</span>
                <p className="text-green-600 font-medium">ผู้ใช้ทั่วไป</p>
              </div>
              <div className="md:col-span-2">
                <span className="font-medium text-gray-700">License Key:</span>
                <p className="font-mono text-green-600 bg-green-50 p-2 rounded mt-1">
                  {licenseKey || 'ยังไม่ได้รับ License Key'}
                </p>
              </div>
            </div>
          </div>

          {/* ฟอร์มกรอก HWID */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-900">กรอก Hardware ID (HWID)</h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  HWID ของคุณ
                </label>
                <input
                  type="text"
                  placeholder="กรอก Hardware ID"
                  className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={hwid}
                  onChange={e => setHwid(e.target.value)}
                />
                <p className="text-sm text-gray-500 mt-1">
                  Hardware ID จะถูกใช้สำหรับการยืนยันตัวตนของเครื่องคอมพิวเตอร์
                </p>
              </div>
              <button 
                type="submit" 
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                บันทึก HWID
              </button>
              {saved && (
                <div className="text-green-600 text-sm text-center bg-green-50 p-3 rounded-lg">
                  ✅ บันทึกสำเร็จ
                </div>
              )}
            </form>
          </div>

          {/* ปุ่มออกจากระบบ */}
          <div className="pt-6 border-t border-gray-200">
            <button 
              onClick={handleLogout} 
              className="w-full bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition-colors font-medium"
            >
              ออกจากระบบ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
