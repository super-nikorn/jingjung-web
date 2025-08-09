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
  const [sendingData, setSendingData] = useState(false);
  const [dataSent, setDataSent] = useState(false);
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
    if (!user || !hwid.trim()) return;
    
    try {
      // บันทึก HWID ลงฐานข้อมูล
      await updateDoc(doc(db, 'users', user.uid), { 
        hwid: hwid.trim(),
        lastUpdated: new Date()
      });
      
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
      console.log('HWID saved successfully');
    } catch (error) {
      console.error('Error saving HWID:', error);
    }
  };

  const handleSendData = async () => {
    if (!user || !hwid.trim()) {
      alert('กรุณากรอก HWID ก่อนส่งข้อมูล');
      return;
    }
    
    setSendingData(true);
    try {
      // สร้าง document ใหม่ใน collection "submissions" 
      const submissionData = {
        email: user.email,
        hwid: hwid.trim(),
        licenseKey: licenseKey || 'ยังไม่มี',
        submittedAt: new Date(),
        status: 'pending'
      };
      
      // บันทึกลงฐานข้อมูล
      await updateDoc(doc(db, 'users', user.uid), { 
        hwid: hwid.trim(),
        lastSubmission: new Date()
      });
      
      console.log('Data sent successfully:', submissionData);
      setDataSent(true);
      setTimeout(() => setDataSent(false), 5000);
      
    } catch (error) {
      console.error('Error sending data:', error);
      alert('เกิดข้อผิดพลาดในการส่งข้อมูล');
    } finally {
      setSendingData(false);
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
      <div className="max-w-3xl mx-auto">
        <div className="bg-white shadow-lg rounded-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">หน้าผู้ใช้</h1>
            <p className="text-gray-600">ยินดีต้อนรับ: {user.email}</p>
          </div>
          
          {/* แจ้งเตือนความสำเร็จ */}
          {saved && (
            <div className="mb-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              บันทึก HWID เรียบร้อยแล้ว!
            </div>
          )}

          {dataSent && (
            <div className="mb-6 bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              ส่งข้อมูล Email + HWID เรียบร้อยแล้ว! ระบบได้รับข้อมูลของคุณแล้ว
            </div>
          )}
          
          {/* ข้อมูลผู้ใช้ */}
          <div className="mb-8 p-6 bg-blue-50 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-blue-900">📋 ข้อมูลผู้ใช้</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium text-gray-700">อีเมล:</span>
                <p className="text-gray-900 font-mono bg-white p-2 rounded mt-1">{user.email}</p>
              </div>
              <div>
                <span className="font-medium text-gray-700">สถานะ:</span>
                <p className="text-green-600 font-medium bg-white p-2 rounded mt-1">✅ ผู้ใช้ทั่วไป</p>
              </div>
              <div className="md:col-span-2">
                <span className="font-medium text-gray-700">License Key:</span>
                <p className="font-mono text-green-600 bg-white p-3 rounded mt-1 border-2 border-green-200">
                  {licenseKey || '⏳ ยังไม่ได้รับ License Key - รอการอนุมัติจาก Admin'}
                </p>
              </div>
            </div>
          </div>

          {/* ฟอร์ม HWID */}
          <div className="mb-8 p-6 bg-yellow-50 rounded-lg border border-yellow-200">
            <h2 className="text-xl font-semibold mb-4 text-yellow-900">🔧 กรอก Hardware ID (HWID)</h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hardware ID ของคุณ:
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                  value={hwid}
                  onChange={e => setHwid(e.target.value)}
                  placeholder="กรุณากรอก HWID ของคุณ..."
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  💡 HWID คือรหัสประจำเครื่องคอมพิวเตอร์ของคุณ
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  💾 บันทึก HWID
                </button>
                
                <button
                  type="button"
                  onClick={handleSendData}
                  disabled={sendingData || !hwid.trim()}
                  className={`flex-1 py-3 px-6 rounded-lg font-medium transition-colors flex items-center justify-center ${
                    sendingData || !hwid.trim()
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                >
                  {sendingData ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      กำลังส่ง...
                    </>
                  ) : (
                    '📤 ส่งข้อมูล Email + HWID'
                  )}
                </button>
              </div>
            </form>
            
            <div className="mt-4 p-3 bg-white rounded border-l-4 border-blue-400">
              <p className="text-sm text-gray-600">
                <strong>คำแนะนำ:</strong> กรอก HWID แล้วกด "บันทึก" ก่อน จากนั้นกด "ส่งข้อมูล" เพื่อส่ง Email + HWID ไปยังระบบ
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
