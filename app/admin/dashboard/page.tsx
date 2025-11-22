'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { Camera, FolderOpen, Users, Upload } from 'lucide-react';

export default function AdminDashboard() {
  const { data: session } = useSession();
  const [stats, setStats] = useState({
    totalPhotos: 0,
    totalGalleries: 0,
    totalClientGalleries: 0,
    recentUploads: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [photosRes, galleriesRes, clientGalleriesRes] = await Promise.all([
        fetch('/api/admin/photos'),
        fetch('/api/admin/galleries'),
        fetch('/api/client/galleries'),
      ]);

      // Check responses and parse JSON safely
      const photos = photosRes.ok 
        ? await photosRes.json().catch(() => ({ photos: [] }))
        : { photos: [] };
      const galleries = galleriesRes.ok
        ? await galleriesRes.json().catch(() => ({ galleries: [] }))
        : { galleries: [] };
      const clientGalleries = clientGalleriesRes.ok
        ? await clientGalleriesRes.json().catch(() => ({ galleries: [] }))
        : { galleries: [] };

      setStats({
        totalPhotos: photos.photos?.length || 0,
        totalGalleries: galleries.galleries?.length || 0,
        totalClientGalleries: clientGalleries.galleries?.length || 0,
        recentUploads: photos.photos?.filter((p: any) => {
          const date = new Date(p.createdAt);
          const weekAgo = new Date();
          weekAgo.setDate(weekAgo.getDate() - 7);
          return date > weekAgo;
        }).length || 0,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back, {session?.user?.name || session?.user?.email}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Photos</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalPhotos}</p>
            </div>
            <Camera className="w-12 h-12 text-gray-400" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Public Galleries</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalGalleries}</p>
            </div>
            <FolderOpen className="w-12 h-12 text-gray-400" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Client Galleries</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalClientGalleries}</p>
            </div>
            <Users className="w-12 h-12 text-gray-400" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Uploads This Week</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.recentUploads}</p>
            </div>
            <Upload className="w-12 h-12 text-gray-400" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          href="/admin/upload"
          className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Upload New Photos</h2>
          <p className="text-gray-600">Add new photos to your portfolio</p>
        </Link>

        <Link
          href="/admin/galleries"
          className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Manage Galleries</h2>
          <p className="text-gray-600">Organize your photos into galleries</p>
        </Link>

        <Link
          href="/admin/client-galleries"
          className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Client Galleries</h2>
          <p className="text-gray-600">Create password-protected galleries for clients</p>
        </Link>

        <Link
          href="/"
          target="_blank"
          className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-2">View Public Site</h2>
          <p className="text-gray-600">Preview your portfolio website</p>
        </Link>
      </div>
    </div>
  );
}

