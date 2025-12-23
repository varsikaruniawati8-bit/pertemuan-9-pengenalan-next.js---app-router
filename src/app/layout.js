'use client';

import './globals.css';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function RootLayout({ children }) {
  const pathname = usePathname();

  const activeClass = (path) =>
    pathname === path
      ? 'font-bold text-blue-600'
      : 'hover:text-blue-500';

  return (
    <html lang="id">
      <body className="bg-gray-50 text-gray-900">
        <nav className="p-4 bg-white shadow-md flex gap-4">
          <Link href="/" className={activeClass('/')}>Home</Link>
          <Link href="/blog" className={activeClass('/blog')}>Blog</Link>
          <Link href="/about" className={activeClass('/about')}>About</Link>
        </nav>

        <main className="container mx-auto p-4">
          {children}
        </main>
      </body>
    </html>
  );
}






