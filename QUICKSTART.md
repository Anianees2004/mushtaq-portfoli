# Quick Start Guide

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Create Environment File

Create a file named `.env.local` in the root directory with the following content:

```env
# Database - Use MongoDB Atlas (free) or local MongoDB
MONGODB_URI=mongodb://localhost:27017/photographer-portfolio

# NextAuth - Generate a random string (you can use: openssl rand -base64 32)
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-random-secret-key-here-change-this

# Cloudinary - Sign up at cloudinary.com to get these
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### Quick Setup Options:

**For MongoDB:**
- **Option A (Recommended)**: Use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier available)
  - Sign up → Create cluster → Get connection string → Replace `MONGODB_URI`
- **Option B**: Install MongoDB locally and use `mongodb://localhost:27017/photographer-portfolio`

**For Cloudinary:**
- Sign up at [cloudinary.com](https://cloudinary.com) (free tier available)
- Go to Dashboard → Copy your Cloud Name, API Key, and API Secret

**For NEXTAUTH_SECRET:**
- Run this command to generate a secure secret:
  ```bash
  # On Windows PowerShell:
  [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes((New-Guid).ToString()))
  
  # Or use any random string generator
  ```

## Step 3: Start the Development Server

```bash
npm run dev
```

The server will start at `http://localhost:3000`

## Step 4: Create Admin User

Open a new terminal and run:

**Windows PowerShell:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/setup" -Method POST -ContentType "application/json" -Body '{"email":"admin@example.com","password":"admin123","name":"Admin"}'
```

**Or use curl (if installed):**
```bash
curl -X POST http://localhost:3000/api/setup -H "Content-Type: application/json" -d "{\"email\":\"admin@example.com\",\"password\":\"admin123\",\"name\":\"Admin\"}"
```

**Or use a tool like Postman/Thunder Client:**
- Method: POST
- URL: `http://localhost:3000/api/setup`
- Headers: `Content-Type: application/json`
- Body (JSON):
```json
{
  "email": "admin@example.com",
  "password": "admin123",
  "name": "Admin"
}
```

## Step 5: Access the Application

1. **Public Website**: Open http://localhost:3000 in your browser
2. **Admin Dashboard**: Go to http://localhost:3000/admin/login
   - Email: `admin@example.com` (or whatever you used in step 4)
   - Password: `admin123` (or whatever you used in step 4)

## Step 6: Start Using the System

1. **Login to Admin Dashboard**
2. **Create a Gallery**:
   - Go to "Galleries" in the sidebar
   - Click "New Gallery"
   - Fill in name, category, and description
   - Click "Create"

3. **Upload Photos**:
   - Go to "Upload Photos" in the sidebar
   - Select the gallery you created
   - Drag and drop photos or click to select
   - Add tags (optional)
   - Click "Upload"

4. **View Your Portfolio**:
   - Go back to the homepage
   - Your photos will appear automatically!

## Troubleshooting

### "Cannot connect to MongoDB"
- Make sure MongoDB is running (if local)
- Check your `MONGODB_URI` is correct
- For Atlas: Make sure your IP is whitelisted

### "Cloudinary upload failed"
- Verify your Cloudinary credentials in `.env.local`
- Check Cloudinary dashboard for any errors

### "Unauthorized" errors
- Make sure you created the admin user (Step 4)
- Check that `NEXTAUTH_SECRET` is set in `.env.local`

### Port already in use
- Change the port: `npm run dev -- -p 3001`
- Or stop the process using port 3000

## Next Steps

- Read `SETUP.md` for detailed configuration
- Read `README.md` for full documentation
- Customize the About and Contact pages
- Deploy to Vercel for production

