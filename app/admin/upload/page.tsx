'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ImageUpload from '@/components/ImageUpload';
import { FolderOpen, Upload as UploadIcon, AlertCircle } from 'lucide-react';

interface Gallery {
  _id: string;
  name: string;
  category: string;
}

export default function UploadPage() {
  const [galleries, setGalleries] = useState<Gallery[]>([]);
  const [selectedGallery, setSelectedGallery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Other');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGalleries();
  }, []);

  const fetchGalleries = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/galleries');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Invalid response format');
      }

      const data = await response.json().catch((err) => {
        console.error('JSON parse error:', err);
        return { galleries: [] };
      });
      
      setGalleries(data.galleries || []);
    } catch (error) {
      console.error('Error fetching galleries:', error);
      setGalleries([]);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['Wedding', 'Portrait', 'Travel', 'Street', 'Fashion', 'Landscape', 'Event', 'Other'];

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <UploadIcon className="w-8 h-8 text-red-500" />
          <h1 className="text-4xl font-bold text-white">Upload Photos</h1>
        </div>
        <p className="text-gray-400">Upload and organize your photos into galleries</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-3xl border border-white/10 bg-gray-900/60 backdrop-blur p-8 shadow-2xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-gray-400 mb-3">
              Select Gallery
            </label>
            {loading ? (
              <div className="w-full px-4 py-3 bg-gray-800/50 rounded-2xl text-gray-400">Loading galleries...</div>
            ) : (
              <select
                value={selectedGallery}
                onChange={(e) => setSelectedGallery(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/40 transition"
              >
                <option value="" className="bg-gray-900">Select a gallery...</option>
                {galleries.map((gallery) => (
                  <option key={gallery._id} value={gallery._id} className="bg-gray-900">
                    {gallery.name} ({gallery.category})
                  </option>
                ))}
              </select>
            )}
            {!loading && galleries.length === 0 && (
              <div className="mt-3 flex items-center gap-2 text-yellow-400 text-sm">
                <AlertCircle className="w-4 h-4" />
                <span>No galleries found. </span>
                <a href="/admin/galleries" className="underline hover:text-yellow-300">Create one first</a>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-gray-400 mb-3">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/40 transition"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat} className="bg-gray-900">
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {selectedGallery && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <ImageUpload
              galleryId={selectedGallery}
              category={selectedCategory}
              onUploadComplete={() => {
                // Optionally refresh galleries or show success
              }}
            />
          </motion.div>
        )}

        {!selectedGallery && (
          <div className="text-center py-12 border border-dashed border-white/10 rounded-2xl">
            <FolderOpen className="w-12 h-12 mx-auto text-gray-600 mb-4" />
            <p className="text-gray-400">Please select a gallery to start uploading photos</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}

