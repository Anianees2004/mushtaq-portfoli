# Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file:

```env
# Database - Use MongoDB Atlas or local MongoDB
MONGODB_URI=mongodb://localhost:27017/photographer-portfolio

# NextAuth - Generate a random string for production
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=generate-a-random-secret-here

# Cloudinary - Get these from your Cloudinary dashboard
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### 3. Setup Cloudinary

1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Get your Cloud Name, API Key, and API Secret from the dashboard
3. Add them to `.env.local`

### 4. Setup MongoDB

**Option A: MongoDB Atlas (Recommended for Production)**
1. Sign up at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string
4. Add it to `.env.local` as `MONGODB_URI`

**Option B: Local MongoDB**
1. Install MongoDB locally
2. Start MongoDB service
3. Use `mongodb://localhost:27017/photographer-portfolio`

### 5. Create Admin User

After starting the server, create an admin user:

**Using curl:**
```bash
curl -X POST http://localhost:3000/api/setup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "your-secure-password",
    "name": "Admin"
  }'
```

**Or using a tool like Postman:**
- Method: POST
- URL: `http://localhost:3000/api/setup`
- Headers: `Content-Type: application/json`
- Body:
```json
{
  "email": "admin@example.com",
  "password": "your-secure-password",
  "name": "Admin"
}
```

### 6. Start Development Server

```bash
npm run dev
```

### 7. Access the Application

- **Public Site**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3000/admin/login
  - Email: The email you used in step 5
  - Password: The password you used in step 5

## First Steps After Setup

1. **Login to Admin Dashboard**
2. **Create a Gallery**
   - Go to `/admin/galleries`
   - Click "New Gallery"
   - Fill in name, category, and description
   - Save

3. **Upload Photos**
   - Go to `/admin/upload`
   - Select the gallery you created
   - Drag and drop photos or click to select
   - Add tags (optional)
   - Click "Upload"

4. **View Your Portfolio**
   - Go to the homepage
   - Your photos should appear automatically

## Production Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import to Vercel
3. Add all environment variables
4. Deploy

### Environment Variables for Production

Make sure to set:
- `MONGODB_URI` - Your production MongoDB connection string
- `NEXTAUTH_URL` - Your production domain (e.g., `https://yourdomain.com`)
- `NEXTAUTH_SECRET` - A secure random string (use `openssl rand -base64 32`)
- `CLOUDINARY_CLOUD_NAME` - Your Cloudinary cloud name
- `CLOUDINARY_API_KEY` - Your Cloudinary API key
- `CLOUDINARY_API_SECRET` - Your Cloudinary API secret

## Troubleshooting

### MongoDB Connection Issues
- Check your connection string
- Ensure MongoDB is running (if local)
- Check firewall settings (if using Atlas)

### Cloudinary Upload Fails
- Verify your API credentials
- Check Cloudinary dashboard for usage limits
- Ensure images are valid formats

### Authentication Not Working
- Check `NEXTAUTH_SECRET` is set
- Verify `NEXTAUTH_URL` matches your domain
- Clear browser cookies and try again

### Images Not Displaying
- Check Cloudinary configuration
- Verify images were uploaded successfully
- Check browser console for errors

## Support

For issues or questions, check the README.md file or create an issue in the repository.

