# AmbreéNoir Website - GitHub Pages Deployment Guide

## 📦 What's Included

Your static website build is in the `frontend/build` folder with:
- Optimized HTML, CSS, and JavaScript
- All images and assets
- Fairy lights and candlelit 3D room effects
- All 6 service pages
- Contact form (currently shows toast notification)

## 🚀 Quick Deploy to GitHub Pages

### Option 1: Using GitHub Web Interface (Easiest for Mobile)

1. **Create a new repository on GitHub:**
   - Go to github.com on any browser
   - Click "New repository"
   - Name it: `ambreenoir-website`
   - Make it Public
   - Don't initialize with README

2. **Upload the build folder:**
   - Click "uploading an existing file"
   - Drag and drop ALL files from the `frontend/build` folder
   - OR click "choose your files" and select all files in build folder
   - Commit the files

3. **Enable GitHub Pages:**
   - Go to repository Settings
   - Click "Pages" in sidebar
   - Source: Deploy from a branch
   - Branch: main / (root)
   - Click Save

4. **Your site will be live at:**
   - `https://[your-username].github.io/ambreenoir-website/`
   - Takes 1-2 minutes to deploy

### Option 2: Using Git (Desktop/Terminal)

```bash
# Navigate to build folder
cd frontend/build

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - AmbreéNoir website"

# Connect to your GitHub repo (replace with your username)
git remote add origin https://github.com/[your-username]/ambreenoir-website.git

# Push to GitHub
git branch -M main
git push -u origin main
```

Then enable GitHub Pages in repository settings.

## 📝 Important Notes

### Contact Form
- Currently shows a success toast notification (mock)
- To make it functional, you'll need to integrate a service like:
  - **Formspree** (free tier available): https://formspree.io
  - **Netlify Forms** (if you switch to Netlify)
  - **EmailJS** (free tier available): https://www.emailjs.com

### Custom Domain (Optional)
1. In your GitHub repo settings → Pages
2. Add your custom domain (e.g., ambreenoir.com)
3. Add DNS records at your domain registrar:
   - Type: CNAME
   - Name: www (or @)
   - Value: [your-username].github.io

### Assets
- All images are included in the build
- Fairy lights and animations work perfectly
- No backend required for static deployment

## 🎨 What Works on GitHub Pages

✅ All visual effects (fairy lights, candlelight, 3D room)
✅ Service cards and information
✅ Navigation and smooth scrolling
✅ Mobile responsive design
✅ All animations and transitions

⚠️ Contact form shows toast but doesn't send (needs form service integration)

## 📞 Need Help?

If you need to integrate a working contact form or add other features, let me know!

Your beautiful AmbreéNoir website is ready to shine! 🌙✨
