# Vercel Deployment Guide

Complete guide to deploy your Mushtaq Portfolio to Vercel.

## Prerequisites

1. **GitHub Account** (or GitLab/Bitbucket)
2. **Vercel Account** (free tier is fine)
3. **MongoDB Atlas Account** (for database)
4. **Cloudinary Account** (for image storage)

## Step 1: Prepare Your Project

### 1.1 Create a `.gitignore` file (if not exists)

Make sure `.env.local` is in `.gitignore`:

```gitignore
# Environment variables
.env.local
.env*.local

# Dependencies
node_modules/

# Next.js
.next/
out/
.vercel

# Logs
*.log
npm-debug.log*

# OS
.DS_Store
Thumbs.db
```

### 1.2 Commit your code to Git

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Ready for Vercel deployment"
```

## Step 2: Push to GitHub

### 2.1 Create a GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click "New repository"
3. Name it (e.g., `mushtaq-portfolio`)
4. Don't initialize with README (you already have files)
5. Click "Create repository"

### 2.2 Push your code

```bash
# Add remote (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 3: Deploy to Vercel

### 3.1 Sign up / Login to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub (recommended) or email
3. Complete the setup

### 3.2 Import Your Project

1. Click **"Add New..."** → **"Project"**
2. Click **"Import Git Repository"**
3. Select your GitHub repository
4. Click **"Import"**

### 3.3 Configure Project Settings

Vercel will auto-detect Next.js. Keep these settings:

- **Framework Preset**: Next.js (auto-detected)
- **Root Directory**: `./` (root)
- **Build Command**: `npm run build` (auto)
- **Output Directory**: `.next` (auto)
- **Install Command**: `npm install` (auto)

## Step 4: Add Environment Variables

**IMPORTANT**: Add all your environment variables in Vercel before deploying!

### 4.1 In Vercel Project Settings

1. Go to your project → **Settings** → **Environment Variables**
2. Add each variable:

#### Required Variables:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database_name
```

```
NEXTAUTH_URL=https://your-project.vercel.app
```

```
NEXTAUTH_SECRET=your-secret-key-here-generate-a-random-string
```

```
CLOUDINARY_CLOUD_NAME=your-cloud-name
```

```
CLOUDINARY_API_KEY=your-api-key
```

```
CLOUDINARY_API_SECRET=your-api-secret
```

#### Optional Variables:

```
CONTACT_WEBHOOK_URL=https://your-webhook-url.com
```

### 4.2 Generate NEXTAUTH_SECRET

Run this command to generate a secure secret:

```bash
openssl rand -base64 32
```

Or use an online generator: https://generate-secret.vercel.app/32

### 4.3 Update NEXTAUTH_URL

- For production: `https://your-project.vercel.app`
- You can update this after first deployment with your custom domain

## Step 5: Deploy

1. Click **"Deploy"** button
2. Wait for build to complete (2-5 minutes)
3. Your site will be live at: `https://your-project.vercel.app`

## Step 6: Post-Deployment Setup

### 6.1 Create Admin User

After deployment, create your admin user:

```bash
curl -X POST https://your-project.vercel.app/api/setup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "your-secure-password",
    "name": "Admin"
  }'
```

Or use PowerShell:

```powershell
curl -X POST https://your-project.vercel.app/api/setup `
  -H "Content-Type: application/json" `
  -d '{\"email\":\"admin@example.com\",\"password\":\"your-password\",\"name\":\"Admin\"}'
```

### 6.2 Test Your Deployment

1. Visit your site: `https://your-project.vercel.app`
2. Test admin login: `https://your-project.vercel.app/admin/login`
3. Upload a test image
4. Check gallery display

## Step 7: Configure Custom Domain (Optional)

1. Go to **Settings** → **Domains**
2. Add your domain (e.g., `mushtaqstudios.com`)
3. Follow DNS configuration instructions
4. Update `NEXTAUTH_URL` to your custom domain

## Step 8: MongoDB Atlas Configuration

### 8.1 Whitelist Vercel IPs

Vercel uses dynamic IPs. For MongoDB Atlas:

1. Go to MongoDB Atlas → **Network Access**
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (0.0.0.0/0)
   - Or add specific Vercel IP ranges if you prefer

### 8.2 Verify Database Connection

Make sure your `MONGODB_URI` includes:
- Username and password
- Database name
- Connection options (if needed)

Example:
```
mongodb+srv://username:password@cluster.mongodb.net/mushtaq_photography?retryWrites=true&w=majority
```

## Step 9: Cloudinary Configuration

1. Verify all three Cloudinary variables are set:
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`

2. Test upload after deployment

## Troubleshooting

### Build Fails

**Error: Module not found**
- Check all imports are correct
- Verify `package.json` has all dependencies

**Error: Environment variables missing**
- Add all required variables in Vercel
- Redeploy after adding variables

### Database Connection Issues

**Error: Cannot connect to MongoDB**
- Verify `MONGODB_URI` is correct
- Check MongoDB Atlas IP whitelist
- Ensure database name doesn't have spaces/apostrophes

### Image Upload Fails

**Error: Cloudinary authentication failed**
- Verify all three Cloudinary variables
- Check for extra spaces in environment variables
- Restart deployment after fixing

### 404 Errors on API Routes

- Verify route paths match (e.g., `/api/admin/photos/upload`)
- Check Next.js version compatibility

## Automatic Deployments

Vercel automatically deploys when you push to:
- `main` branch → Production
- Other branches → Preview deployments

## Updating Your Site

1. Make changes locally
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Your changes"
   git push
   ```
3. Vercel automatically deploys the update

## Performance Tips

1. **Enable Image Optimization**: Already configured with Next.js Image component
2. **Use CDN**: Vercel CDN is automatic
3. **Monitor**: Check Vercel Analytics for performance

## Support

- Vercel Docs: https://vercel.com/docs
- Next.js Deployment: https://nextjs.org/docs/deployment
- Vercel Support: https://vercel.com/support

## Quick Checklist

- [ ] Code pushed to GitHub
- [ ] Vercel account created
- [ ] Project imported to Vercel
- [ ] All environment variables added
- [ ] MongoDB Atlas IP whitelist configured
- [ ] Cloudinary credentials verified
- [ ] First deployment successful
- [ ] Admin user created
- [ ] Test upload works
- [ ] Custom domain configured (optional)

---

**Your site will be live at:** `https://your-project.vercel.app`

Good luck with your deployment! 🚀

