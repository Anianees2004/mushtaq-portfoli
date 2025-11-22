# Quick Start Guide

## How to Run the Application

### Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required packages (Next.js, React, MongoDB, Cloudinary, etc.)

### Step 2: Set Up Environment Variables

Create a `.env.local` file in the root directory (same level as `package.json`) with the following content:

```env
# Database - MongoDB Connection String
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database_name

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here-generate-a-random-string

# Cloudinary Configuration (for image storage)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Optional: Contact Form Webhook
CONTACT_WEBHOOK_URL=https://your-webhook-url.com
```

**Important Notes:**
- Replace all placeholder values with your actual credentials
- For `NEXTAUTH_SECRET`, generate a random string (you can use: `openssl rand -base64 32`)
- Get MongoDB URI from MongoDB Atlas or your local MongoDB instance
- Get Cloudinary credentials from your Cloudinary dashboard

### Step 3: Start the Development Server

Run the following command:

```bash
npm run dev
```

The application will start on **http://localhost:3000**

### Step 4: Create Admin User

After the server starts, create your first admin user by running this command in a new terminal:

**For Windows (PowerShell):**
```powershell
curl -X POST http://localhost:3000/api/setup `
  -H "Content-Type: application/json" `
  -d '{\"email\":\"admin@example.com\",\"password\":\"your-password\",\"name\":\"Admin\"}'
```

**For Windows (CMD):**
```cmd
curl -X POST http://localhost:3000/api/setup -H "Content-Type: application/json" -d "{\"email\":\"admin@example.com\",\"password\":\"your-password\",\"name\":\"Admin\"}"
```

**For Mac/Linux:**
```bash
curl -X POST http://localhost:3000/api/setup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "your-password",
    "name": "Admin"
  }'
```

Replace `admin@example.com` and `your-password` with your desired credentials.

### Step 5: Access the Application

- **Public Website**: http://localhost:3000
- **Admin Login**: http://localhost:3000/admin/login
- **Admin Dashboard**: http://localhost:3000/admin/dashboard (after login)

## Available Scripts

- `npm run dev` - Start development server (with hot reload)
- `npm run build` - Build for production
- `npm run start` - Start production server (after build)
- `npm run lint` - Run ESLint to check for code issues

## Troubleshooting

### Database Connection Issues
- Make sure MongoDB is running (if using local MongoDB)
- Check your MongoDB URI in `.env.local`
- Verify your IP is whitelisted in MongoDB Atlas (if using Atlas)
- Check the terminal for connection error messages

### Port Already in Use
If port 3000 is already in use, you can change it:
```bash
npm run dev -- -p 3001
```

### Module Not Found Errors
If you see import errors, try:
```bash
rm -rf node_modules .next
npm install
npm run dev
```

### Environment Variables Not Loading
- Make sure `.env.local` is in the root directory
- Restart the dev server after changing `.env.local`
- Don't commit `.env.local` to git (it should be in `.gitignore`)

## Next Steps

1. **Login to Admin Panel**: Use the credentials you created
2. **Create a Gallery**: Go to `/admin/galleries` and create your first gallery
3. **Upload Photos**: Go to `/admin/upload` and upload photos to your gallery
4. **View Public Site**: Visit `/` to see your portfolio

## Production Deployment

For production deployment:

1. Build the application:
   ```bash
   npm run build
   ```

2. Set all environment variables in your hosting platform (Vercel, Netlify, etc.)

3. Deploy using your preferred platform

