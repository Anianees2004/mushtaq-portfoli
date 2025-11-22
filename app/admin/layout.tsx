'use client';

import { useSession } from 'next-auth/react';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import { signOut } from 'next-auth/react';
import { 
  LayoutDashboard, 
  Upload, 
  FolderOpen, 
  Users, 
  Settings,
  LogOut,
  Camera
} from 'lucide-react';
import Logo from '@/components/shared/Logo';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const isAuthPage = pathname === '/admin/login';

  useEffect(() => {
    if (!isAuthPage && status === 'unauthenticated') {
      router.replace('/admin/login');
    }
  }, [status, router, isAuthPage]);

  if (isAuthPage) {
    return <>{children}</>;
  }

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black flex items-center justify-center text-white">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black flex flex-col items-center justify-center text-center px-6 text-white space-y-4">
        <div className="text-2xl font-semibold">Redirecting to admin login…</div>
        <p className="text-gray-300 max-w-md">
          We couldn’t find an active session. Please sign in again to manage galleries and uploads.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white">
      <div className="flex">
        {/* Sidebar */}
        <aside className="relative w-72 bg-black/70 backdrop-blur-lg border-r border-white/10 min-h-screen">
          <div className="p-6">
            <Logo href="/admin/dashboard" />
          </div>
          <nav className="mt-8 space-y-1">
            <Link
              href="/admin/dashboard"
              className="flex items-center space-x-3 px-6 py-3 rounded-lg mx-4 text-sm font-medium transition bg-white/5 hover:bg-white/10"
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>Dashboard</span>
            </Link>
            <Link
              href="/admin/upload"
              className="flex items-center space-x-3 px-6 py-3 rounded-lg mx-4 text-sm font-medium transition hover:bg-white/10"
            >
              <Upload className="w-5 h-5" />
              <span>Upload Photos</span>
            </Link>
            <Link
              href="/admin/galleries"
              className="flex items-center space-x-3 px-6 py-3 rounded-lg mx-4 text-sm font-medium transition hover:bg-white/10"
            >
              <FolderOpen className="w-5 h-5" />
              <span>Galleries</span>
            </Link>
            <Link
              href="/admin/client-galleries"
              className="flex items-center space-x-3 px-6 py-3 rounded-lg mx-4 text-sm font-medium transition hover:bg-white/10"
            >
              <Users className="w-5 h-5" />
              <span>Client Galleries</span>
            </Link>
            <Link
              href="/admin/settings"
              className="flex items-center space-x-3 px-6 py-3 rounded-lg mx-4 text-sm font-medium transition hover:bg-white/10"
            >
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </Link>
          </nav>
          <div className="absolute bottom-0 w-72 p-6 border-t border-white/10 bg-black/60 backdrop-blur">
            <button
              onClick={() => signOut({ callbackUrl: '/admin/login' })}
              className="flex items-center space-x-3 w-full px-4 py-2 text-red-300 hover:bg-white/10 rounded transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="min-h-screen rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-2xl">
          {children}
          </div>
        </main>
      </div>
    </div>
  );
}

