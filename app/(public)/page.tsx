'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Navigation from '@/components/client/Navigation';
import { ArrowRight } from 'lucide-react';

interface Gallery {
  _id: string;
  name: string;
  category: string;
  coverImageUrl?: string;
  isFeatured: boolean;
}

interface Photo {
  _id: string;
  title: string;
  cloudinaryUrl: string;
  thumbnailUrl: string;
  category: string;
}

export default function HomePage() {
  const [featuredPhotos, setFeaturedPhotos] = useState<Photo[]>([]);
  const [featuredGalleries, setFeaturedGalleries] = useState<Gallery[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    fetchHomeData();
  }, []);

  // Auto-rotate background images every 5 seconds
  useEffect(() => {
    if (featuredPhotos.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % featuredPhotos.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [featuredPhotos.length]);

  const fetchHomeData = async () => {
    try {
      const [photosRes, galleriesRes] = await Promise.all([
        fetch('/api/public/photos?limit=20'), // Fetch more photos for rotation
        fetch('/api/public/galleries?featured=true'),
      ]);

      // Safely parse JSON responses
      let photosData = { photos: [] };
      let galleriesData = { galleries: [] };

      try {
        if (photosRes.ok) {
          const contentType = photosRes.headers.get('content-type');
          if (contentType?.includes('application/json')) {
            const text = await photosRes.text();
            if (text && text.trim()) {
              photosData = JSON.parse(text);
            }
          }
        }
      } catch (err) {
        console.error('Error parsing photos response:', err);
      }

      try {
        if (galleriesRes.ok) {
          const contentType = galleriesRes.headers.get('content-type');
          if (contentType?.includes('application/json')) {
            const text = await galleriesRes.text();
            if (text && text.trim()) {
              galleriesData = JSON.parse(text);
            }
          }
        }
      } catch (err) {
        console.error('Error parsing galleries response:', err);
      }

      setFeaturedPhotos(photosData.photos || []);
      setFeaturedGalleries(galleriesData.galleries || []);
    } catch (error) {
      console.error('Error fetching home data:', error);
      setFeaturedPhotos([]);
      setFeaturedGalleries([]);
    } finally {
      setLoading(false);
    }
  };

  const heroImage = featuredPhotos[currentImageIndex]?.cloudinaryUrl || featuredPhotos[0]?.cloudinaryUrl || '/placeholder-hero.jpg';

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Images with Fade Transition */}
        <div className="absolute inset-0">
          {featuredPhotos.map((photo, index) => (
            <div
              key={photo._id}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                backgroundImage: `url(${photo.cloudinaryUrl})`,
              }}
            />
          ))}
          {featuredPhotos.length === 0 && (
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(/placeholder-hero.jpg)`,
              }}
            />
          )}
        </div>
        <div className="absolute inset-0 bg-black/40" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative z-10 text-center text-white px-4"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-4"
          >
            Mushtaq <span className="text-red-500">Photography</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl mb-8 text-gray-200"
          >
            Capturing moments, creating memories
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <Link
              href="/gallery"
              className="inline-flex items-center space-x-2 bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all hover:scale-105 hover:shadow-xl"
            >
              <span>View Gallery</span>
              <motion.div
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        >
          <div className="animate-bounce">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </motion.div>
      </section>

      {/* Featured Galleries */}
      {featuredGalleries.length > 0 && (
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="py-20 px-4 bg-white"
        >
          <div className="max-w-7xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl font-bold text-center mb-12"
            >
              Featured Galleries
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredGalleries.map((gallery, index) => (
                <motion.div
                  key={gallery._id}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5, type: 'spring', stiffness: 100 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group cursor-pointer"
                >
                  <Link href={`/gallery/${gallery._id}`}>
                    <div className="relative h-64 overflow-hidden rounded-2xl shadow-lg group-hover:shadow-2xl transition-shadow duration-300">
                      {gallery.coverImageUrl ? (
                        <motion.img
                          src={gallery.coverImageUrl}
                          alt={gallery.name}
                          className="w-full h-full object-cover"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.6, ease: 'easeOut' }}
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                          <span className="text-gray-400">No image</span>
                        </div>
                      )}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"
                        initial={{ opacity: 0.6 }}
                        whileHover={{ opacity: 0.8 }}
                        transition={{ duration: 0.3 }}
                      />
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 p-6 text-white"
                        initial={{ y: 20, opacity: 0 }}
                        whileHover={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <h3 className="text-2xl font-bold mb-2">{gallery.name}</h3>
                        <p className="text-sm text-gray-200">{gallery.category}</p>
                      </motion.div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* Featured Photos Grid */}
      {featuredPhotos.length > 0 && (
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="py-20 px-4 bg-gray-50"
        >
          <div className="max-w-7xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl font-bold text-center mb-12"
            >
              Latest Work
            </motion.h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {featuredPhotos.slice(0, 8).map((photo, index) => (
                <motion.div
                  key={photo._id}
                  initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
                  whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08, duration: 0.5, type: 'spring', stiffness: 100 }}
                  whileHover={{ scale: 1.05, zIndex: 10, rotateY: 5 }}
                  className="relative aspect-square overflow-hidden rounded-xl group cursor-pointer shadow-lg hover:shadow-2xl transition-shadow"
                >
                  <motion.img
                    src={photo.thumbnailUrl || photo.cloudinaryUrl}
                    alt={photo.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 p-4 text-white"
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="font-semibold text-sm">{photo.title || 'Untitled'}</p>
                    <p className="text-xs text-gray-300">{photo.category}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-center mt-12"
            >
              <Link
                href="/gallery"
                className="inline-flex items-center space-x-2 text-gray-900 font-semibold hover:text-red-600 transition-all hover:scale-105 group"
              >
                <span>View All Photos</span>
                <motion.div
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ArrowRight className="w-5 h-5 group-hover:text-red-600 transition-colors" />
                </motion.div>
              </Link>
            </motion.div>
          </div>
        </motion.section>
      )}

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-gray-900 text-white py-12 px-4"
      >
        <div className="max-w-7xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400"
          >
            © {new Date().getFullYear()} Ani – Freelance. All rights reserved.
          </motion.p>
        </div>
      </motion.footer>
    </div>
  );
}
