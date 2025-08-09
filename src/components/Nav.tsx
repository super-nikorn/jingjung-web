"use client";
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';

export default function Nav() {
  const { user, role, loading } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      // ลบ admin session ด้วย
      localStorage.removeItem('admin_session');
      localStorage.removeItem('admin_login_time');
      router.push('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-xl font-bold hover:text-blue-200 transition-colors">
              POS System
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-4">
            <Link 
              href="/" 
              className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Home
            </Link>
            
            {!loading && !user && (
              <>
                <Link 
                  href="/register" 
                  className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  Register
                </Link>
                <Link 
                  href="/login" 
                  className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  Login
                </Link>
              </>
            )}

            {!loading && user && (
              <>
                {role === 'admin' && (
                  <Link 
                    href="/adminpage" 
                    className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
                  >
                    สำหรับผู้ดูแลระบบเท่านั้น
                  </Link>
                )}
                {role === 'user' && (
                  <Link 
                    href="/userpage" 
                    className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
                  >
                    สถานะผู้ใช้
                  </Link>
                )}
                <span className="px-3 py-2 text-sm text-blue-200">
                  {user.email}
                </span>
                <button 
                  onClick={handleLogout}
                  className="px-3 py-2 rounded-md text-sm font-medium hover:bg-red-600 transition-colors bg-red-500"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
