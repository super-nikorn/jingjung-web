"use client";
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';

export default function AdminPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [selectedUid, setSelectedUid] = useState('');
  const [licenseKey, setLicenseKey] = useState('');
  const [success, setSuccess] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // ใช้ setTimeout เพื่อให้ client-side hydration เสร็จก่อน
    const checkAdminSession = () => {
      const adminSession = localStorage.getItem('admin_session');
      const adminLoginTime = localStorage.getItem('admin_login_time');
      
      if (adminSession === 'true' && adminLoginTime) {
        // ตรวจสอบว่า session หมดอายุหรือยัง (24 ชั่วโมง)
        const loginTime = parseInt(adminLoginTime);
        const now = Date.now();
        const hoursPassed = (now - loginTime) / (1000 * 60 * 60);
        
        if (hoursPassed > 24) {
          // Session หมดอายุ
          localStorage.removeItem('admin_session');
          localStorage.removeItem('admin_login_time');
          router.replace('/admin-login');
          return;
        }
        
        // Admin session valid, load users
        setIsAuthorized(true);
        loadUsers();
      } else {
        // ไม่มี admin session
        router.replace('/admin-login');
      }
      setIsLoading(false);
    };

    // รอ client-side hydration เสร็จ
    setTimeout(checkAdminSession, 100);
  }, [router]);

  const loadUsers = async () => {
    try {
      const snapshot = await getDocs(collection(db, 'users'));
      const usersData = snapshot.docs.map(doc => ({ uid: doc.id, ...doc.data() }));
      setUsers(usersData);
      console.log('Users loaded:', usersData);
    } catch (error) {
      console.error('Error loading users:', error);
    }
  };

  const handleAssign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUid || !licenseKey) return;
    
    try {
      await updateDoc(doc(db, 'users', selectedUid), { licenseKey });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
      setLicenseKey('');
      setSelectedUid('');
      
      // Refresh users list
      const snapshot = await getDocs(collection(db, 'users'));
      setUsers(snapshot.docs.map(doc => ({ uid: doc.id, ...doc.data() })));
      console.log('License key assigned successfully');
    } catch (error) {
      console.error('Error assigning license key:', error);
    }
  };

  const handleLogout = async () => {
    // ลบ admin session
    localStorage.removeItem('admin_session');
    localStorage.removeItem('admin_login_time');
    window.location.href = '/admin-login';
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">กำลังตรวจสอบสิทธิ์...</p>
        </div>
      </div>
    );
  }

  // ถ้าไม่ได้รับอนุญาต
  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">ไม่มีสิทธิ์เข้าถึง</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white shadow-lg rounded-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">หน้าผู้ดูแลระบบ</h1>
            <p className="text-gray-600">ยินดีต้อนรับ Admin</p>
          </div>
          
          {/* รายการผู้ใช้ */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-6 text-gray-900">รายชื่อผู้ใช้ทั้งหมด</h2>
            <div className="bg-gray-50 rounded-lg p-6">
              {users.length === 0 ? (
                <p className="text-gray-500 text-center py-8">ไม่มีผู้ใช้ในระบบ</p>
              ) : (
                <div className="grid gap-4">
                  {users.map(u => (
                    <div key={u.uid} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center space-x-4">
                            <div>
                              <p className="font-semibold text-gray-900">{u.email}</p>
                              <p className="text-sm text-gray-500">ID: {u.uid.substring(0, 12)}...</p>
                            </div>
                          </div>
                          <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                            <div>
                              <span className="font-medium text-gray-700">HWID:</span>
                              <p className="text-gray-600 font-mono">{u.hwid || 'ยังไม่ได้กรอก'}</p>
                            </div>
                            <div>
                              <span className="font-medium text-gray-700">License Key:</span>
                              <p className="text-gray-600 font-mono">{u.licenseKey || 'ยังไม่ได้รับ'}</p>
                            </div>
                            <div>
                              <span className="font-medium text-gray-700">สมัครเมื่อ:</span>
                              <p className="text-gray-600">{u.createdAt?.toDate?.()?.toLocaleDateString?.() || 'N/A'}</p>
                            </div>
                          </div>
                        </div>
                        <div className="ml-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            u.licenseKey ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {u.licenseKey ? 'มี License' : 'ยังไม่มี License'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ส่วนกำหนด License Key */}
          <div className="mb-8">
            <div className="bg-blue-50 rounded-lg p-6">
              <h2 className="text-2xl font-semibold mb-6 text-blue-900">กำหนด License Key ให้ผู้ใช้</h2>
              <form onSubmit={handleAssign} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">เลือกผู้ใช้</label>
                  <select
                    className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={selectedUid}
                    onChange={e => setSelectedUid(e.target.value)}
                    required
                  >
                    <option value="">-- เลือกผู้ใช้ --</option>
                    {users.map(u => (
                      <option key={u.uid} value={u.uid}>
                        {u.email} {u.licenseKey ? '(มี License แล้ว)' : '(ยังไม่มี License)'}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">License Key</label>
                  <input
                    type="text"
                    placeholder="กรอก License Key ที่ต้องการมอบให้"
                    className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={licenseKey}
                    onChange={e => setLicenseKey(e.target.value)}
                    required
                  />
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  มอบ License Key
                </button>
                {success && (
                  <div className="text-green-600 text-sm text-center bg-green-50 p-3 rounded-lg">
                    ✅ มอบ License Key สำเร็จ
                  </div>
                )}
              </form>
            </div>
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
