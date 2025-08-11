import './globals.css';
import type { Metadata } from 'next';
import { AuthProvider } from '../context/AuthContext';
import ClientLayout from './ClientLayout';
import '@fortawesome/fontawesome-free/css/all.min.css';


export const metadata: Metadata = {
  title: 'Jingjung-POS | จิงจัง-พีโอเอส',
  description: 'แนะนำโปรแกรมขายสินค้าสำหรับร้านค้า',
  icons: {
    icon: '/logo/jingjungLogo.ico',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body>
        <AuthProvider>
          <ClientLayout>{children}</ClientLayout>
        </AuthProvider>
      </body>
    </html>
  );
}
