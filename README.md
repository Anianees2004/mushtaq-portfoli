# Photographer Portfolio System

A professional photography portfolio system with an admin dashboard and public portfolio website.

## Features

### Admin Dashboard
- Secure login system
- Image upload with drag & drop
- Automatic image compression and optimization (WEBP/AVIF)
- Cloudinary CDN integration
- Gallery management
- Client gallery creator with password protection
- Image settings and metadata management

### Public Portfolio Website
- Fullscreen hero section with smooth animations
- Masonry gallery layout with filters
- Lightbox viewer with swipe navigation
- About and Contact pages
- SEO optimized
- Responsive design

## Tech Stack

- **Frontend**: Next.js 16, React, TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js v5
- **Database**: MongoDB with Mongoose
- **Image Storage**: Cloudinary
- **Animations**: Framer Motion

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env.local` file in the root directory:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/photographer-portfolio

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here-change-in-production

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### 3. Setup Admin User

Create an admin user by making a POST request to `/api/setup`:

```bash
curl -X POST http://localhost:3000/api/setup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "your-password",
    "name": "Admin"
  }'
```

Or use the admin interface after the first deployment.

### 4. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` for the public site and `http://localhost:3000/admin/login` for the admin dashboard.

## Project Structure

```
├── app/
│   ├── admin/          # Admin dashboard pages
│   ├── api/            # API routes
│   ├── client/         # Client gallery pages
│   ├── gallery/        # Public gallery pages
│   ├── about/          # About page
│   ├── contact/        # Contact page
│   └── page.tsx        # Homepage
├── components/         # Reusable components
├── lib/                # Utilities and configurations
│   ├── models/         # Database models
│   ├── mongodb.ts      # Database connection
│   ├── cloudinary.ts   # Cloudinary integration
│   └── auth.ts         # Auth configuration
└── types/              # TypeScript types
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Environment Variables for Production

Make sure to set all environment variables in your hosting platform:
- `MONGODB_URI` - Your MongoDB connection string
- `NEXTAUTH_URL` - Your production URL
- `NEXTAUTH_SECRET` - A secure random string
- `CLOUDINARY_CLOUD_NAME` - Your Cloudinary cloud name
- `CLOUDINARY_API_KEY` - Your Cloudinary API key
- `CLOUDINARY_API_SECRET` - Your Cloudinary API secret

## Usage

### Admin Dashboard

1. Login at `/admin/login`
2. Create galleries at `/admin/galleries`
3. Upload photos at `/admin/upload`
4. Create client galleries at `/admin/client-galleries`

### Public Website

- Homepage: `/`
- Gallery: `/gallery`
- About: `/about`
- Contact: `/contact`
- Client Gallery: `/client/[slug]`

## License

MIT
