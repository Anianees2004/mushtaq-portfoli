import mongoose, { Schema, Document } from 'mongoose';

export interface IClientGallery extends Document {
  name: string;
  slug: string;
  password: string;
  description?: string;
  clientName?: string;
  clientEmail?: string;
  allowDownload: boolean;
  allowFavorites: boolean;
  photos: mongoose.Types.ObjectId[];
  favorites?: string[]; // Array of photo IDs that client favorited
  expiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ClientGallerySchema = new Schema<IClientGallery>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      trim: true,
    },
    clientName: {
      type: String,
      trim: true,
    },
    clientEmail: {
      type: String,
      trim: true,
      lowercase: true,
    },
    allowDownload: {
      type: Boolean,
      default: true,
    },
    allowFavorites: {
      type: Boolean,
      default: true,
    },
    photos: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Photo',
      },
    ],
    favorites: [String],
    expiresAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.ClientGallery || mongoose.model<IClientGallery>('ClientGallery', ClientGallerySchema);

