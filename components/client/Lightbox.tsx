'use client';

import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Download, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Photo {
  _id: string;
  title: string;
  description?: string;
  cloudinaryUrl: string;
  webpUrl?: string;
  exifData?: any;
}

interface LightboxProps {
  photos: Photo[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
  allowDownload?: boolean;
}

export default function Lightbox({
  photos,
  currentIndex,
  isOpen,
  onClose,
  onNext,
  onPrevious,
  allowDownload = true,
}: LightboxProps) {
  const currentPhoto = photos[currentIndex];

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrevious();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onNext, onPrevious]);

  const handleDownload = () => {
    if (!currentPhoto) return;
    const link = document.createElement('a');
    link.href = currentPhoto.cloudinaryUrl;
    link.download = currentPhoto.title;
    link.click();
  };

  const handleShare = async () => {
    if (!currentPhoto) return;
    const url = window.location.href;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: currentPhoto.title,
          text: currentPhoto.description || '',
          url: url,
        });
      } catch (err) {
        // User cancelled or error
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(url);
      alert('Link copied to clipboard!');
    }
  };

  if (!isOpen || !currentPhoto) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black bg-opacity-95 flex items-center justify-center"
        onClick={onClose}
      >
        <motion.button
          onClick={onClose}
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          className="absolute top-4 right-4 text-white hover:text-red-500 z-10 transition-colors"
        >
          <X className="w-8 h-8" />
        </motion.button>

        <div className="relative max-w-7xl w-full h-full flex items-center justify-center p-4">
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              onPrevious();
            }}
            whileHover={{ scale: 1.2, x: -5 }}
            whileTap={{ scale: 0.9 }}
            disabled={currentIndex === 0}
            className="absolute left-4 text-white hover:text-red-500 z-10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-12 h-12" />
          </motion.button>

          <motion.img
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.8, x: currentIndex > 0 ? 100 : -100 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            src={currentPhoto.webpUrl || currentPhoto.cloudinaryUrl}
            alt={currentPhoto.title}
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            whileHover={{ scale: 1.2, x: 5 }}
            whileTap={{ scale: 0.9 }}
            disabled={currentIndex === photos.length - 1}
            className="absolute right-4 text-white hover:text-red-500 z-10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-12 h-12" />
          </motion.button>
        </div>

        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ delay: 0.2 }}
          className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-75 text-white p-6"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex-1">
              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-xl font-semibold"
              >
                {currentPhoto.title}
              </motion.h3>
              {currentPhoto.description && (
                <p className="text-gray-300 mt-1">{currentPhoto.description}</p>
              )}
              {currentPhoto.exifData && (
                <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-400">
                  {currentPhoto.exifData.camera && (
                    <span>📷 {currentPhoto.exifData.camera}</span>
                  )}
                  {currentPhoto.exifData.lens && (
                    <span>🔍 {currentPhoto.exifData.lens}</span>
                  )}
                  {currentPhoto.exifData.iso && (
                    <span>ISO {currentPhoto.exifData.iso}</span>
                  )}
                  {currentPhoto.exifData.aperture && (
                    <span>f/{currentPhoto.exifData.aperture}</span>
                  )}
                </div>
              )}
            </div>
            <div className="flex items-center space-x-4 ml-6">
              {allowDownload && (
                <button
                  onClick={handleDownload}
                  className="text-white hover:text-gray-300 transition-colors"
                  title="Download"
                >
                  <Download className="w-6 h-6" />
                </button>
              )}
              <button
                onClick={handleShare}
                className="text-white hover:text-gray-300 transition-colors"
                title="Share"
              >
                <Share2 className="w-6 h-6" />
              </button>
              <span className="text-gray-400">
                {currentIndex + 1} / {photos.length}
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

