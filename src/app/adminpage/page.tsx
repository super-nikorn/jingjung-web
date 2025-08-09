'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface User {
	id: string;
	email: string;
	hwid: string;
	createdAt: string;
	updatedAt?: string;
}

export default function AdminPage() {
	const [users, setUsers] = useState<User[]>([]);
	const [loading, setLoading] = useState(true);
	const [isAuthorized, setIsAuthorized] = useState(false);
	const router = useRouter();

	useEffect(() => {
		const checkAdminSession = () => {
			const adminSession = localStorage.getItem('admin_session');
			const adminLoginTime = localStorage.getItem('admin_login_time');
			if (adminSession === 'true' && adminLoginTime) {
				const loginTime = parseInt(adminLoginTime);
				const hoursPassed = (Date.now() - loginTime) / (1000 * 60 * 60);
				if (hoursPassed > 24) {
					handleLogout();
				} else {
					setIsAuthorized(true);
					loadUsers();
				}
			} else {
				router.push('/admin-login');
			}
			setLoading(false);
		};
		setTimeout(checkAdminSession, 100);
	}, [router]);

	const loadUsers = async () => {
		try {
			const snapshot = await getDocs(collection(db, 'users'));
			const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as User));
			setUsers(list);
		} catch (e) {
			console.error('Error loading users:', e);
		}
	};

	const handleLogout = () => {
		localStorage.removeItem('admin_session');
		localStorage.removeItem('admin_login_time');
		router.push('/');
	};

	const formatDate = (d?: string) => {
		if (!d) return 'ไม่ระบุ';
		return new Date(d).toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
	};

	if (loading) {
		return <div className="min-h-screen bg-gray-900 flex items-center justify-center"><div className="text-white">กำลังโหลด...</div></div>;
	}
	if (!isAuthorized) return null;

	return (
		<div className="min-h-screen bg-gray-900 py-8">
			<div className="max-w-7xl mx-auto px-4">
				<div className="bg-gray-800 rounded-lg shadow-lg p-8">
					<div className="flex justify-between items-center mb-8">
						<h1 className="text-3xl font-bold text-white">🛠️ Admin Dashboard</h1>
						<button onClick={handleLogout} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded">ออกจากระบบ</button>
					</div>
					<div className="mb-6">
						<h2 className="text-xl text-gray-300">ผู้ใช้ทั้งหมด ({users.length})</h2>
					</div>
					<table className="w-full text-left border-collapse">
						<thead><tr className="bg-gray-700 text-gray-200"><th className="px-4 py-2 border">อีเมลล์</th><th className="px-4 py-2 border">HWID</th><th className="px-4 py-2 border">วันที่สมัคร</th><th className="px-4 py-2 border">อัปเดตล่าสุด</th><th className="px-4 py-2 border">UID</th></tr></thead>
						<tbody>
							{users.length === 0 ? <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-400">ยังไม่มีผู้ใช้</td></tr> : users.map(u => (
								<tr key={u.id} className="bg-gray-750 hover:bg-gray-700 text-gray-300">
									<td className="px-4 py-2 border">{u.email}</td>
									<td className="px-4 py-2 border">{u.hwid || <span className="italic text-yellow-400">ยังไม่ส่ง</span>}</td>
									<td className="px-4 py-2 border">{formatDate(u.createdAt)}</td>
									<td className="px-4 py-2 border">{formatDate(u.updatedAt)}</td>
									<td className="px-4 py-2 border font-mono text-sm text-gray-400">{u.id}</td>
								</tr>
							))}
						</tbody>
					</table>
					<div className="mt-6 text-center"><button onClick={loadUsers} className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded">รีเฟรช</button></div>
				</div>
			</div>
		</div>
	);
}
