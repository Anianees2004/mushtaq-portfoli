import mongoose, { Schema, Document } from 'mongoose';

export interface IPhoto extends Document {
  title: string;
  description?: string;
  tags: string[];
  category: string;
  galleryId: mongoose.Types.ObjectId;
  clientGalleryId?: mongoose.Types.ObjectId;
  cloudinaryPublicId: string;
  cloudinaryUrl: string;
  thumbnailUrl: string;
  webpUrl?: string;
  avifUrl?: string;
  isVisible: boolean;
  exifData?: {
    camera?: string;
    lens?: string;
    iso?: number;
    aperture?: string;
    shutterSpeed?: string;
    focalLength?: string;
    location?: string;
  };
  watermark?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const PhotoSchema = new Schema<IPhoto>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    category: {
      type: String,
      required: true,
      enum: ['Wedding', 'Portrait', 'Travel', 'Street', 'Fashion', 'Landscape', 'Event', 'Other'],
      default: 'Other',
    },
    galleryId: {
      type: Schema.Types.ObjectId,
      ref: 'Gallery',
      required: true,
    },
    clientGalleryId: {
      type: Schema.Types.ObjectId,
      ref: 'ClientGallery',
    },
    cloudinaryPublicId: {
      type: String,
      required: true,
    },
    cloudinaryUrl: {
      type: String,
      required: true,
    },
    thumbnailUrl: {
      type: String,
      required: true,
    },
    webpUrl: {
      type: String,
    },
    avifUrl: {
      type: String,
    },
    isVisible: {
      type: Boolean,
      default: true,
    },
    exifData: {
      camera: String,
      lens: String,
      iso: Number,
      aperture: String,
      shutterSpeed: String,
      focalLength: String,
      location: String,
    },
    watermark: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Photo || mongoose.model<IPhoto>('Photo', PhotoSchema);

