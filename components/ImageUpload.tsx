'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X, Loader2 } from 'lucide-react';

interface ImageUploadProps {
  onUploadComplete?: (photos: any[]) => void;
  galleryId?: string;
  category?: string;
}

export default function ImageUpload({ onUploadComplete, galleryId, category = 'Other' }: ImageUploadProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [tags, setTags] = useState('');

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles((prev) => [...prev, ...acceptedFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp', '.heic'],
    },
    multiple: true,
  });

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (files.length === 0 || !galleryId) {
      alert('Please select files and a gallery');
      return;
    }

    setUploading(true);
    setProgress(0);

    try {
      const formData = new FormData();
      files.forEach((file) => {
        formData.append('files', file);
      });
      formData.append('galleryId', galleryId);
      formData.append('category', category);
      formData.append('tags', tags);

      const response = await fetch('/api/admin/photos/upload', {
        method: 'POST',
        body: formData,
      });

      // Handle response with proper error checking
      let result: any = { success: false, error: 'Unknown error' };

      if (response.ok) {
        const contentType = response.headers.get('content-type');
        if (contentType?.includes('application/json')) {
          try {
            const text = await response.text();
            if (text && text.trim()) {
              result = JSON.parse(text);
            } else {
              throw new Error('Empty response from server');
            }
          } catch (parseError) {
            console.error('JSON parse error:', parseError);
            throw new Error('Invalid response from server. Please try again.');
          }
        } else {
          const text = await response.text().catch(() => '');
          throw new Error(`Server returned ${contentType || 'unknown format'}. ${text.substring(0, 100)}`);
        }
      } else {
        // Try to get error message from response
        try {
          const text = await response.text();
          if (text) {
            const errorData = JSON.parse(text);
            throw new Error(errorData.error || `Server error: ${response.status}`);
          }
        } catch {
          throw new Error(`Upload failed: ${response.status} ${response.statusText}`);
        }
      }

      if (result.success) {
        setFiles([]);
        setTags('');
        setProgress(100);
        if (onUploadComplete) {
          onUploadComplete(result.photos);
        }
        
        const successMsg = result.errors && result.errors.length > 0
          ? `Successfully uploaded ${result.photos.length} photo(s). Some files failed: ${result.errors.join(', ')}`
          : `Successfully uploaded ${result.photos.length} photo(s)`;
        
        alert(successMsg);
      } else {
        const errorMsg = result.details 
          ? `${result.error}: ${Array.isArray(result.details) ? result.details.join(', ') : result.details}`
          : result.error || 'Upload failed';
        throw new Error(errorMsg);
      }
    } catch (error: any) {
      console.error('Upload error:', error);
      const errorMsg = error.message || 'Failed to upload photos. Please check:\n1. Cloudinary is configured\n2. MongoDB is connected\n3. Gallery exists and is valid';
      alert(errorMsg);
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-gray-400 mb-3">
          Tags (comma-separated)
        </label>
        <input
          type="text"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="e.g., wedding, outdoor, portrait"
          className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder-gray-500 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/40 transition"
        />
      </div>

      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-3xl p-12 text-center cursor-pointer transition-all ${
          isDragActive
            ? 'border-red-500 bg-red-500/10 scale-105'
            : 'border-white/20 hover:border-red-500/50 hover:bg-white/5'
        }`}
      >
        <input {...getInputProps()} />
        <Upload className={`w-16 h-16 mx-auto mb-4 ${isDragActive ? 'text-red-500' : 'text-gray-400'}`} />
        {isDragActive ? (
          <p className="text-red-400 font-semibold text-lg">Drop the files here...</p>
        ) : (
          <div>
            <p className="text-white mb-2 font-medium">
              Drag & drop images here, or click to select
            </p>
            <p className="text-sm text-gray-400">
              Supports JPEG, PNG, WEBP, HEIC
            </p>
          </div>
        )}
      </div>

      {files.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">
              Selected Files ({files.length})
            </h3>
            <button
              onClick={() => setFiles([])}
              className="text-sm text-gray-400 hover:text-red-400 transition-colors"
            >
              Clear All
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {files.map((file, index) => (
              <div key={index} className="relative group rounded-2xl overflow-hidden border border-white/10">
                <img
                  src={URL.createObjectURL(file)}
                  alt={file.name}
                  className="w-full h-32 object-cover"
                />
                <button
                  onClick={() => removeFile(index)}
                  className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                >
                  <X className="w-4 h-4" />
                </button>
                <p className="text-xs text-gray-300 mt-1 px-2 truncate bg-black/50">{file.name}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {uploading && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm text-white">
            <span>Uploading...</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-red-600 to-pink-500 h-3 rounded-full transition-all shadow-lg shadow-red-500/30"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {files.length > 0 && galleryId && (
        <button
          onClick={handleUpload}
          disabled={uploading}
          className="w-full rounded-2xl bg-gradient-to-r from-red-600 to-pink-500 px-6 py-4 text-sm font-semibold uppercase tracking-[0.3em] text-white shadow-lg shadow-red-600/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 hover:scale-[1.02] active:scale-[0.98]"
        >
          {uploading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Uploading...</span>
            </>
          ) : (
            <>
              <Upload className="w-5 h-5" />
              <span>Upload {files.length} Photo(s)</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}

