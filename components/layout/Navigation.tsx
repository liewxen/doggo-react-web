'use client';

import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="fixed top-4 left-4 z-50 flex gap-2">
      <Link
        href="/"
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        Home
      </Link>
      <Link
        href="/login"
        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
      >
        Login
      </Link>
    </nav>
  );
}