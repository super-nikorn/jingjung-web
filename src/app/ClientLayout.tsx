'use client';

import { usePathname } from 'next/navigation';
import Navigation from '../components/Navigation';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // ไม่แสดง Navigation ในหน้า admin
  const hideNavigation = pathname?.startsWith('/admin');

  return (
    <>
      {!hideNavigation && <Navigation />}
      <main>{children}</main>
    </>
  );
}
