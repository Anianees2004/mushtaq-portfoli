# Project Structure

This document describes the reorganized project structure.

## Folder Organization

### Public Pages (`app/(public)/`)
- **Home**: `app/(public)/page.tsx` - Main landing page
- **Gallery**: `app/(public)/gallery/page.tsx` - Public photo gallery
- **About**: `app/(public)/about/page.tsx` - About page
- **Contact**: `app/(public)/contact/page.tsx` - Contact form page

### Admin Pages (`app/admin/`)
- **Dashboard**: `app/admin/dashboard/page.tsx` - Admin dashboard
- **Login**: `app/admin/login/page.tsx` - Admin login
- **Upload**: `app/admin/upload/page.tsx` - Photo upload interface
- **Galleries**: `app/admin/galleries/page.tsx` - Gallery management
- **Client Galleries**: `app/admin/client-galleries/page.tsx` - Client gallery management
- **Settings**: `app/admin/settings/page.tsx` - Admin settings

### Client Pages (`app/(client)/`)
- **Client Gallery**: `app/(client)/[slug]/page.tsx` - Password-protected client gallery view

### API Routes (`app/api/`)

#### Public APIs (`app/api/public/`)
- **Photos**: `app/api/public/photos/route.ts` - Get public photos
- **Galleries**: `app/api/public/galleries/route.ts` - Get public galleries

#### Admin APIs (`app/api/admin/`)
- **Photos**: `app/api/admin/photos/route.ts` - Admin photo management
- **Photos Upload**: `app/api/admin/photos/upload/route.ts` - Photo upload endpoint
- **Galleries**: `app/api/admin/galleries/route.ts` - Admin gallery management

#### Client APIs (`app/api/client/`)
- **Galleries**: `app/api/client/galleries/route.ts` - Client gallery access

#### Other APIs
- **Auth**: `app/api/auth/[...nextauth]/route.ts` - NextAuth configuration
- **Contact**: `app/api/contact/route.ts` - Contact form submission
- **Setup**: `app/api/setup/route.ts` - Initial admin user setup
- **Test Cloudinary**: `app/api/test-cloudinary/route.ts` - Cloudinary test endpoint

### Components

#### Client Components (`components/client/`)
- **Navigation**: `components/client/Navigation.tsx` - Main navigation bar
- **Lightbox**: `components/client/Lightbox.tsx` - Image lightbox viewer

#### Shared Components (`components/shared/`)
- **Logo**: `components/shared/Logo.tsx` - Logo component (used across all pages)

#### Server Components (`components/server/`)
- Reserved for future server components

## Route Groups

Next.js route groups (folders with parentheses) are used for organization:
- `(public)` - Public-facing pages (doesn't affect URLs)
- `(client)` - Client gallery pages (doesn't affect URLs)
- `(admin)` - Could be used for admin pages (currently using `admin/` directly)

## URL Structure

The route groups don't affect URLs:
- `/` → `app/(public)/page.tsx`
- `/gallery` → `app/(public)/gallery/page.tsx`
- `/about` → `app/(public)/about/page.tsx`
- `/contact` → `app/(public)/contact/page.tsx`
- `/admin/*` → `app/admin/*`
- `/client/[slug]` → `app/(client)/[slug]/page.tsx`

## API Endpoints

- `/api/public/photos` - Public photos
- `/api/public/galleries` - Public galleries
- `/api/admin/photos` - Admin photo management
- `/api/admin/photos/upload` - Photo upload
- `/api/admin/galleries` - Admin gallery management
- `/api/client/galleries` - Client gallery access
- `/api/contact` - Contact form
- `/api/setup` - Admin setup

## Benefits of This Structure

1. **Clear Separation**: Public, admin, and client code are clearly separated
2. **Better Organization**: Related files are grouped together
3. **Easier Maintenance**: Easier to find and modify specific features
4. **Scalability**: Easy to add new features in the appropriate folders
5. **Type Safety**: Better organization helps with TypeScript type checking

