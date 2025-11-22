import mongoose, { Schema, Document } from 'mongoose';

export interface IGallery extends Document {
  name: string;
  description?: string;
  category: string;
  coverImageUrl?: string;
  isPublic: boolean;
  isFeatured: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

const GallerySchema = new Schema<IGallery>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: ['Wedding', 'Portrait', 'Travel', 'Street', 'Fashion', 'Landscape', 'Event', 'Other'],
      default: 'Other',
    },
    coverImageUrl: {
      type: String,
    },
    isPublic: {
      type: Boolean,
      default: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    sortOrder: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Gallery || mongoose.model<IGallery>('Gallery', GallerySchema);

