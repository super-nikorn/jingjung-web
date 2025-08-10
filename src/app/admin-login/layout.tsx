import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Login - JingJung System',
  description: 'หน้าเข้าสู่ระบบสำหรับแอดมิน',
};

export default function AdminLoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
