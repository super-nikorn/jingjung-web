import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Page - JingJung System',
  description: 'หน้าแอดมินสำหรับจัดการระบบ',
};

export default function AdminPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
