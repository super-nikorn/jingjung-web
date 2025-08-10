'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useRouter } from 'next/navigation';

interface UserData {
  id: string;
  email: string;
  role: string;
  hwid: string;
  createdAt: any;
  updatedAt?: any;
}

export default function AdminPage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const [users, setUsers] = useState<UserData[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/admin-login');
      return;
    }

    if (user) {
      checkAdminAccess();
    }
  }, [user, loading, router]);

  const checkAdminAccess = async () => {
    if (!user) return;

    try {
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      
      if (!userDoc.exists() || userDoc.data().role !== 'admin') {
        router.push('/admin-login');
        return;
      }

      fetchData();
    } catch (error) {
      console.error('Error checking admin access:', error);
      router.push('/admin-login');
    }
  };

  const fetchData = async () => {
    setLoadingData(true);
    try {
      // ดึงข้อมูลผู้ใช้เท่านั้น
      const usersSnapshot = await getDocs(collection(db, 'users'));
      const usersData = usersSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as UserData[];
      
      // กรองแสดงเฉพาะผู้ใช้ทั่วไป (ไม่ใช่ admin)
      const regularUsers = usersData.filter(user => user.role !== 'admin');
      setUsers(regularUsers);
    } catch (error: any) {
      console.error('Error fetching data:', error);
      if (error.code === 'permission-denied') {
        console.error('Admin permission denied. Please check Firestore rules.');
      }
    }
    setLoadingData(false);
  };

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  if (loading || loadingData) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">กำลังโหลดข้อมูล...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header สำหรับแอดมิน (ไม่มี Navigation) */}
      <div className="bg-red-600 text-white p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Admin Dashboard</h1>
          <div className="flex items-center space-x-4">
            <span>Admin: {user.email}</span>
            <button
              onClick={handleLogout}
              className="bg-red-700 hover:bg-red-800 px-4 py-2 rounded"
            >
              ออกจากระบบ
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* ข้อมูลผู้ใช้งาน */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="px-6 py-4 bg-gray-50 border-b">
            <h2 className="text-lg font-semibold">ข้อมูลผู้ใช้ทั่วไป ({users.length})</h2>
            <p className="text-sm text-gray-600">แสดงเฉพาะผู้ใช้ที่มี role = "user" เท่านั้น</p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    อีเมล
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    สถานะ
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    HWID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    วันที่ลงทะเบียน
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    อัปเดตล่าสุด
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.map((userData) => (
                  <tr key={userData.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {userData.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        userData.role === 'admin' 
                          ? 'bg-red-100 text-red-800' 
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {userData.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">
                      {userData.hwid || (
                        <span className="text-gray-400 italic">ยังไม่ส่ง</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {userData.createdAt ? (
                        userData.createdAt.toDate ? 
                          new Date(userData.createdAt.toDate()).toLocaleDateString('th-TH') :
                          new Date(userData.createdAt).toLocaleDateString('th-TH')
                      ) : 'ไม่ทราบ'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {userData.updatedAt ? (
                        userData.updatedAt.toDate ? 
                          new Date(userData.updatedAt.toDate()).toLocaleString('th-TH') :
                          new Date(userData.updatedAt).toLocaleString('th-TH')
                      ) : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* สถิติ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">ผู้ใช้ทั่วไป</h3>
            <p className="text-3xl font-bold text-blue-600">{users.length}</p>
            <p className="text-sm text-gray-500 mt-1">ไม่รวม Admin</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">ส่ง HWID แล้ว</h3>
            <p className="text-3xl font-bold text-green-600">
              {users.filter(user => user.hwid).length}
            </p>
            <p className="text-sm text-gray-500 mt-1">จากผู้ใช้ทั่วไป</p>
          </div>
        </div>
      </div>
    </div>
  );
}
