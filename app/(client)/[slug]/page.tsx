'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Lightbox from '@/components/client/Lightbox';
import { Lock, Download, Heart } from 'lucide-react';
import Logo from '@/components/shared/Logo';

interface Photo {
  _id: string;
  title: string;
  description?: string;
  cloudinaryUrl: string;
  thumbnailUrl: string;
  webpUrl?: string;
}

interface ClientGallery {
  _id: string;
  name: string;
  description?: string;
  allowDownload: boolean;
  allowFavorites: boolean;
  photos: Photo[];
}

export default function ClientGalleryPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  
  const [gallery, setGallery] = useState<ClientGallery | null>(null);
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [error, setError] = useState('');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    fetchGallery();
  }, [slug]);

  const fetchGallery = async () => {
    try {
      const response = await fetch(`/api/client/galleries?slug=${slug}`);
      
      let data: any = { authenticated: false, gallery: null };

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
            setError('Invalid response from server');
            return;
          }
        } else {
          console.error('Expected JSON but got:', contentType);
          setError('Invalid response format');
          return;
        }
      } else {
        const text = await response.text().catch(() => '');
        console.error('HTTP error:', response.status, text);
        setError(`Failed to load gallery (${response.status})`);
        return;
      }
      
      if (data.authenticated) {
        setGallery(data.gallery);
        setAuthenticated(true);
        setFavorites(data.gallery?.favorites || []);
      } else {
        setGallery(data.gallery);
      }
    } catch (error) {
      console.error('Error fetching gallery:', error);
      setError('Failed to load gallery');
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch(`/api/client/galleries?slug=${slug}&password=${password}`);
      
      let data: any = { authenticated: false };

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
            setError('Invalid response from server');
            return;
          }
        } else {
          setError('Invalid response format');
          return;
        }
      } else {
        const text = await response.text().catch(() => '');
        try {
          const errorData = JSON.parse(text);
          setError(errorData.error || 'Authentication failed');
        } catch {
          setError('Authentication failed');
        }
        return;
      }

      if (data.authenticated) {
        setGallery(data.gallery);
        setAuthenticated(true);
        setFavorites(data.gallery?.favorites || []);
      } else {
        setError('Invalid password');
      }
    } catch (error) {
      console.error('Authentication error:', error);
      setError(error instanceof Error ? error.message : 'Failed to authenticate');
    }
  };

  const toggleFavorite = (photoId: string) => {
    if (!gallery?.allowFavorites) return;
    
    setFavorites((prev) => {
      const newFavorites = prev.includes(photoId)
        ? prev.filter((id) => id !== photoId)
        : [...prev, photoId];
      // In a real app, you'd save this to the server
      return newFavorites;
    });
  };

  const handleDownload = (photo: Photo) => {
    if (!gallery?.allowDownload) return;
    const link = document.createElement('a');
    link.href = photo.cloudinaryUrl;
    link.download = photo.title || 'photo';
    link.click();
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  if (!gallery) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p>Loading gallery...</p>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <Logo href="/" variant="light" className="justify-center mb-4" />
            <h1 className="text-3xl font-bold mb-2">{gallery.name}</h1>
            {gallery.description && (
              <p className="text-gray-400">{gallery.description}</p>
            )}
          </div>
          
          <div className="bg-gray-800/50 backdrop-blur border border-white/10 rounded-2xl p-8">
            <div className="flex items-center justify-center mb-6">
              <Lock className="w-12 h-12 text-red-500" />
            </div>
            <h2 className="text-xl font-semibold text-center mb-4">Password Protected</h2>
            <p className="text-gray-400 text-center mb-6">
              This gallery is password protected. Please enter the password to view.
            </p>
            
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                />
              </div>
              
              {error && (
                <div className="text-red-400 text-sm text-center">{error}</div>
              )}
              
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                Unlock Gallery
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white">
      <header className="sticky top-0 z-10 bg-black/50 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Logo href="/" variant="light" />
          <button
            onClick={() => router.push('/')}
            className="text-gray-400 hover:text-white transition-colors"
          >
            Back to Home
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">{gallery.name}</h1>
          {gallery.description && (
            <p className="text-gray-400">{gallery.description}</p>
          )}
        </div>

        {gallery.photos.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500">No photos in this gallery yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {gallery.photos.map((photo, index) => (
              <div
                key={photo._id}
                className="relative group cursor-pointer"
                onClick={() => openLightbox(index)}
              >
                <div className="aspect-square overflow-hidden rounded-lg">
                  <img
                    src={photo.thumbnailUrl || photo.cloudinaryUrl}
                    alt={photo.title || 'Photo'}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                  {gallery.allowFavorites && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(photo._id);
                      }}
                      className={`p-2 rounded-full ${
                        favorites.includes(photo._id)
                          ? 'bg-red-600 text-white'
                          : 'bg-white/20 text-white'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${favorites.includes(photo._id) ? 'fill-current' : ''}`} />
                    </button>
                  )}
                  {gallery.allowDownload && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDownload(photo);
                      }}
                      className="p-2 rounded-full bg-white/20 text-white"
                    >
                      <Download className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Lightbox
        photos={gallery.photos}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={() => {
          if (lightboxIndex < gallery.photos.length - 1) {
            setLightboxIndex(lightboxIndex + 1);
          }
        }}
        onPrevious={() => {
          if (lightboxIndex > 0) {
            setLightboxIndex(lightboxIndex - 1);
          }
        }}
        allowDownload={gallery.allowDownload}
      />
    </div>
  );
}

