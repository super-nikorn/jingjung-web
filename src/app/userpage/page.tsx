'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function UserPage() {
  const { user, loading } = useAuth();
  const [hwid, setHwid] = useState('');
  const [currentHwid, setCurrentHwid] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
      return;
    }

    if (user) {
      loadUserData();
    }
  }, [user, loading, router]);

  const loadUserData = async () => {
    if (!user) return;

    try {
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (userDoc.exists()) {
        const userData = userDoc.data();
        setCurrentHwid(userData.hwid || '');
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const handleSubmitHwid = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !hwid.trim()) return;

    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      // Use setDoc with merge to create document if not exists
      await setDoc(doc(db, 'users', user.uid), {
        hwid: hwid.trim(),
        updatedAt: new Date().toISOString(),
      }, { merge: true });

      setCurrentHwid(hwid.trim());
      setHwid('');
      setSuccess('บันทึก HWID เรียบร้อยแล้ว!');
    } catch (error: any) {
      setError('เกิดข้อผิดพลาดในการบันทึกข้อมูล');
      console.error('Error updating HWID:', error);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-xl">กำลังโหลด...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-8">
            หน้าผู้ใช้
          </h1>

          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-700 mb-2">
                ข้อมูลผู้ใช้
              </h2>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p><strong>อีเมลล์:</strong> {user.email}</p>
                <p><strong>UID:</strong> {user.uid}</p>
                <p><strong>HWID ปัจจุบัน:</strong> {currentHwid || 'ยังไม่ได้ตั้งค่า'}</p>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-700 mb-4">
                ส่งข้อมูล HWID
              </h2>
              
              <form onSubmit={handleSubmitHwid} className="space-y-4">
                <div>
                  <label htmlFor="hwid" className="block text-sm font-medium text-gray-700 mb-2">
                    Hardware ID
                  </label>
                  <input
                    type="text"
                    id="hwid"
                    value={hwid}
                    onChange={(e) => setHwid(e.target.value)}
                    placeholder="กรอก HWID ของคุณ"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {error && (
                  <div className="text-red-600 text-sm">
                    {error}
                  </div>
                )}

                {success && (
                  <div className="text-green-600 text-sm">
                    {success}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting || !hwid.trim()}
                  className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-lg transition duration-200"
                >
                  {submitting ? 'กำลังส่งข้อมูล...' : 'ส่งข้อมูล HWID'}
                </button>
              </form>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-2">คำแนะนำ:</h3>
              <ul className="text-blue-700 text-sm space-y-1">
                <li>• HWID คือรหัสประจำเครื่องคอมพิวเตอร์ของคุณ</li>
                <li>• ใช้สำหรับยืนยันตัวตนและความปลอดภัย</li>
                <li>• สามารถอัปเดต HWID ได้ตลอดเวลา</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
