'use client';

import { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Copy } from 'lucide-react';

interface ClientGallery {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  clientName?: string;
  allowDownload: boolean;
  allowFavorites: boolean;
  photos: any[];
}

export default function ClientGalleriesPage() {
  const [galleries, setGalleries] = useState<ClientGallery[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingGallery, setEditingGallery] = useState<ClientGallery | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    password: '',
    description: '',
    clientName: '',
    clientEmail: '',
    allowDownload: true,
    allowFavorites: true,
  });

  useEffect(() => {
    fetchGalleries();
  }, []);

  const fetchGalleries = async () => {
    try {
      const response = await fetch('/api/client/galleries');
      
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
      console.error('Error fetching client galleries:', error);
      setGalleries([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = '/api/client/galleries';
      const method = 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Invalid response format');
      }

      const result = await response.json().catch((err) => {
        console.error('JSON parse error:', err);
        throw new Error('Invalid response from server');
      });

      if (result.success) {
        setShowModal(false);
        setEditingGallery(null);
        setFormData({
          name: '',
          slug: '',
          password: '',
          description: '',
          clientName: '',
          clientEmail: '',
          allowDownload: true,
          allowFavorites: true,
        });
        fetchGalleries();
        alert(`Client gallery created! Share this link: ${window.location.origin}/client/${result.gallery.slug}`);
      }
    } catch (error) {
      console.error('Error saving client gallery:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this client gallery?')) return;
    // Add DELETE endpoint if needed
  };

  const copyLink = (slug: string) => {
    const link = `${window.location.origin}/client/${slug}`;
    navigator.clipboard.writeText(link);
    alert('Link copied to clipboard!');
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Client Galleries</h1>
          <p className="text-gray-600 mt-2">Create password-protected galleries for clients</p>
        </div>
        <button
          onClick={() => {
            setEditingGallery(null);
            setFormData({
              name: '',
              slug: '',
              password: '',
              description: '',
              clientName: '',
              clientEmail: '',
              allowDownload: true,
              allowFavorites: true,
            });
            setShowModal(true);
          }}
          className="bg-gray-900 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-gray-800"
        >
          <Plus className="w-5 h-5" />
          <span>New Client Gallery</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {galleries.map((gallery) => (
          <div key={gallery._id} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-lg">{gallery.name}</h3>
                {gallery.clientName && (
                  <p className="text-sm text-gray-600">Client: {gallery.clientName}</p>
                )}
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-4 line-clamp-2">
              {gallery.description || 'No description'}
            </p>
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Photos:</span>
                <span className="font-semibold">{gallery.photos?.length || 0}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Download:</span>
                <span>{gallery.allowDownload ? '✓' : '✗'}</span>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => copyLink(gallery.slug)}
                className="flex-1 bg-gray-100 text-gray-900 px-3 py-2 rounded text-sm hover:bg-gray-200 flex items-center justify-center space-x-1"
              >
                <Copy className="w-4 h-4" />
                <span>Copy Link</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4">New Client Gallery</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Gallery Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  URL Slug *
                </label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                    required
                    placeholder="e.g., ramya-wedding"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Link: {typeof window !== 'undefined' && window.location.origin}/client/{formData.slug || 'slug'}
                  </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password *
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Client Name
                </label>
                <input
                  type="text"
                  value={formData.clientName}
                  onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Client Email
                </label>
                <input
                  type="email"
                  value={formData.clientEmail}
                  onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                  rows={3}
                />
              </div>
              <div className="flex items-center space-x-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.allowDownload}
                    onChange={(e) => setFormData({ ...formData, allowDownload: e.target.checked })}
                    className="mr-2"
                  />
                  <span className="text-sm">Allow Download</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.allowFavorites}
                    onChange={(e) => setFormData({ ...formData, allowFavorites: e.target.checked })}
                    className="mr-2"
                  />
                  <span className="text-sm">Allow Favorites</span>
                </label>
              </div>
              <div className="flex space-x-3">
                <button
                  type="submit"
                  className="flex-1 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800"
                >
                  Create
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingGallery(null);
                  }}
                  className="flex-1 bg-gray-100 text-gray-900 px-4 py-2 rounded-lg hover:bg-gray-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

