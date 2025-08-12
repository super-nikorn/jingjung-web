'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { doc, getDoc, updateDoc, setDoc, Timestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useRouter } from 'next/navigation';

interface UserData {
  email: string;
  role: string;
  hwid: string;
  createdAt: Timestamp | Date;
}

export default function UserPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [hwid, setHwid] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const fetchUserData = useCallback(async () => {
    if (!user) return;

    try {
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (userDoc.exists()) {
        setUserData(userDoc.data() as UserData);
        setHwid(userDoc.data().hwid || '');
      } else {
        const newData = {
          email: user.email,
          role: 'user',
          hwid: '',
          createdAt: new Date()
        };
        await setDoc(doc(db, 'users', user.uid), newData);
        setUserData(newData as UserData);
      }
    } catch (e) {
      console.error('Error fetching user data:', e);
    }
  }, [user]);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
      return;
    }
    if (user) {
      fetchUserData();
    }
  }, [user, loading, router, fetchUserData]);

  const handleSubmitHwid = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user || !hwid.trim()) return;

    setSubmitting(true);
    setMessage('');

    try {
      await updateDoc(doc(db, 'users', user.uid), {
        hwid: hwid.trim(),
        updatedAt: new Date()
      });
      setMessage('ส่งข้อมูล HWID สำเร็จ!');
      await fetchUserData();
    } catch (err) {
      const error = err as { code?: string; message?: string };
      console.error('Error submitting HWID:', error);
      if (error.code === 'permission-denied') {
        setMessage('ไม่มีสิทธิ์ในการส่งข้อมูล กรุณาติดต่อแอดมิน');
      } else if (error.code === 'not-found') {
        setMessage('ไม่พบข้อมูลผู้ใช้ กรุณาล็อกอินใหม่');
      } else {
        setMessage('เกิดข้อผิดพลาดในการส่งข้อมูล: ' + (error.message || ''));
      }
    }
    setSubmitting(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">กำลังโหลด...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            หน้าผู้ใช้งาน
          </h1>

          {/* ข้อมูลผู้ใช้ */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">ข้อมูลผู้ใช้</h2>
            <div className="space-y-2">
              <p><span className="font-medium">อีเมล:</span> {user.email}</p>
              <p><span className="font-medium">สถานะ:</span> {userData?.role || 'user'}</p>
              <p><span className="font-medium">วันที่ลงทะเบียน:</span> {
                userData?.createdAt ? (
                  userData.createdAt instanceof Timestamp
                    ? userData.createdAt.toDate().toLocaleDateString('th-TH')
                    : (userData.createdAt as Date).toLocaleDateString('th-TH')
                ) : 'ไม่ทราบ'
              }</p>
              <p><span className="font-medium">HWID ปัจจุบัน:</span> {
                userData?.hwid ? (
                  <span className="text-green-600 font-mono">{userData.hwid}</span>
                ) : (
                  <span className="text-gray-500">ยังไม่ได้ส่ง</span>
                )
              }</p>
            </div>
          </div>

          {/* ฟอร์มส่ง HWID */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">ส่งข้อมูล HWID</h2>
            
            {message && (
              <div className={`px-4 py-3 rounded mb-4 ${
                message.includes('สำเร็จ') 
                  ? 'bg-green-100 border border-green-400 text-green-700'
                  : 'bg-red-100 border border-red-400 text-red-700'
              }`}>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmitHwid} className="space-y-4">
              <div>
                <label htmlFor="hwid" className="block text-sm font-medium text-gray-700 mb-1">
                  Hardware ID (HWID)
                </label>
                <input
                  type="text"
                  id="hwid"
                  value={hwid}
                  onChange={(e) => setHwid(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="กรอก HWID ของคุณ"
                />
                <p className="text-sm text-gray-500 mt-1">
                  กรอก Hardware ID ของเครื่องคอมพิวเตอร์ของคุณ
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting || !hwid.trim()}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
              >
                {submitting ? 'กำลังส่งข้อมูล...' : 'ส่งข้อมูล HWID'}
              </button>
            </form>
          </div>

          {/* คำแนะนำ */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
            <h3 className="font-semibold text-blue-800 mb-2">คำแนะนำ:</h3>
            <ul className="text-blue-700 text-sm space-y-1">
              <li>• HWID คือรหัสเฉพาะของเครื่องคอมพิวเตอร์ของคุณ</li>
              <li>• คุณสามารถส่งข้อมูล HWID ใหม่ได้หากมีการเปลี่ยนแปลง</li>
              <li>• ข้อมูลจะถูกเก็บไว้อย่างปลอดภัยในระบบ</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
