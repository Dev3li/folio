import '@fontsource-variable/caveat';
import '@fontsource-variable/plus-jakarta-sans';
import './globals.css';

import CursorTrail from '@/components/CursorTrail';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'Ali Ayman — Front-End Developer',
  icons: {
    icon: [{ url: '/Component4.svg', type: 'image/svg+xml' }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CursorTrail />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
