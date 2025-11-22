# Quick Deployment Checklist

## Before Deploying

### 1. Environment Variables to Add in Vercel

Copy these to Vercel → Settings → Environment Variables:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database_name
NEXTAUTH_URL=https://your-project.vercel.app
NEXTAUTH_SECRET=generate-with-openssl-rand-base64-32
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
CONTACT_WEBHOOK_URL=https://your-webhook-url (optional)
```

### 2. Generate NEXTAUTH_SECRET

Run this in your terminal:
```bash
openssl rand -base64 32
```

Or use: https://generate-secret.vercel.app/32

### 3. MongoDB Atlas Setup

- [ ] Whitelist IP: Add `0.0.0.0/0` (allow all) in Network Access
- [ ] Verify connection string format
- [ ] Test connection locally first

### 4. Cloudinary Setup

- [ ] Get credentials from https://cloudinary.com/console
- [ ] Verify all three variables are set
- [ ] Test upload locally

## Deployment Steps

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push
   ```

2. **Go to Vercel**
   - Visit https://vercel.com
   - Sign up/Login with GitHub
   - Click "Add New Project"
   - Import your repository

3. **Add Environment Variables**
   - Go to Settings → Environment Variables
   - Add all variables from step 1
   - Make sure to select "Production", "Preview", and "Development"

4. **Deploy**
   - Click "Deploy"
   - Wait 2-5 minutes
   - Your site will be live!

5. **Create Admin User**
   ```bash
   curl -X POST https://your-project.vercel.app/api/setup \
     -H "Content-Type: application/json" \
     -d '{"email":"admin@example.com","password":"your-password","name":"Admin"}'
   ```

## After Deployment

- [ ] Test homepage loads
- [ ] Test admin login
- [ ] Test image upload
- [ ] Test gallery display
- [ ] Check MongoDB connection
- [ ] Verify Cloudinary uploads work

## Common Issues

**Build fails?**
- Check all imports are correct
- Verify package.json dependencies

**Database connection fails?**
- Check MongoDB Atlas IP whitelist
- Verify MONGODB_URI format

**Image upload fails?**
- Verify all Cloudinary variables
- Check for typos in environment variables

**404 on API routes?**
- Verify route paths are correct
- Check Next.js version compatibility

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Vercel Support: https://vercel.com/support

