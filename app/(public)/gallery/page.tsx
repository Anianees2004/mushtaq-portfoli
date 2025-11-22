'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Navigation from '@/components/client/Navigation';
import Lightbox from '@/components/client/Lightbox';

interface Photo {
  _id: string;
  title: string;
  description?: string;
  cloudinaryUrl: string;
  thumbnailUrl: string;
  webpUrl?: string;
  category: string;
  exifData?: any;
}

const categories = ['All', 'Wedding', 'Portrait', 'Travel', 'Street', 'Fashion', 'Landscape', 'Event'];

export default function GalleryPage() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [filteredPhotos, setFilteredPhotos] = useState<Photo[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPhotos();
  }, []);

  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredPhotos(photos);
    } else {
      setFilteredPhotos(photos.filter((p) => p.category === selectedCategory));
    }
  }, [selectedCategory, photos]);

  const fetchPhotos = async () => {
    try {
      const response = await fetch('/api/public/photos?limit=100');
      
      let data = { photos: [] };

      if (response.ok) {
        const contentType = response.headers.get('content-type');
        if (contentType?.includes('application/json')) {
          try {
            const text = await response.text();
            if (text && text.trim()) {
              data = JSON.parse(text);
            }
          } catch (parseError) {
            console.error('JSON parse error:', parseError);
            console.error('Response text preview:', (await response.text()).substring(0, 200));
          }
        } else {
          console.error('Expected JSON but got:', contentType);
        }
      } else {
        console.error('HTTP error:', response.status, response.statusText);
      }
      
      setPhotos(data.photos || []);
      setFilteredPhotos(data.photos || []);
    } catch (error) {
      console.error('Error fetching photos:', error);
      setPhotos([]);
      setFilteredPhotos([]);
    } finally {
      setLoading(false);
    }
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black flex items-center justify-center text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 border-4 border-red-500 border-t-transparent rounded-full mx-auto mb-4"
          />
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-lg"
          >
            Loading gallery...
          </motion.p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white">
      <Navigation />

      <div className="pt-28 pb-16 px-4 relative">
        <div className="absolute inset-x-0 top-32 mx-auto h-72 max-w-4xl bg-gradient-to-r from-red-600/30 via-purple-500/30 to-blue-500/30 blur-3xl opacity-40 pointer-events-none" />

        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="uppercase tracking-[0.35em] text-sm text-gray-400 mb-4">Curated Stories</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Gallery</h1>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Dive into portraits, weddings, travel stories, and cinematic frames captured with natural light and honest emotion.
            </p>
          </motion.div>

          {/* Category Filters */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full border text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-red-600 to-pink-500 text-white border-transparent shadow-lg shadow-red-500/30'
                    : 'border-white/10 text-gray-300 hover:border-white/40'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Masonry Grid */}
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6">
            {filteredPhotos.map((photo, index) => (
              <motion.div
                key={photo._id}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ 
                  delay: (index % 8) * 0.05, 
                  duration: 0.5,
                  type: 'spring',
                  stiffness: 100
                }}
                whileHover={{ scale: 1.03, y: -5 }}
                className="mb-6 break-inside-avoid cursor-pointer group rounded-3xl overflow-hidden border border-white/5 bg-white/5 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-shadow"
                onClick={() => {
                  const actualIndex = filteredPhotos.findIndex((p) => p._id === photo._id);
                  openLightbox(actualIndex);
                }}
              >
                <div className="relative overflow-hidden">
                  <motion.img
                    src={photo.thumbnailUrl || photo.cloudinaryUrl}
                    alt={photo.title}
                    className="w-full h-auto object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    loading="lazy"
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 p-4"
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-white font-semibold mb-1">{photo.title || 'Untitled'}</p>
                    <p className="text-xs uppercase tracking-[0.3em] text-gray-300">{photo.category}</p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredPhotos.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No photos found in this category.</p>
            </div>
          )}
        </div>
      </div>

      <Lightbox
        photos={filteredPhotos}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={() => {
          if (lightboxIndex < filteredPhotos.length - 1) {
            setLightboxIndex(lightboxIndex + 1);
          }
        }}
        onPrevious={() => {
          if (lightboxIndex > 0) {
            setLightboxIndex(lightboxIndex - 1);
          }
        }}
        allowDownload={true}
      />
    </div>
  );
}

