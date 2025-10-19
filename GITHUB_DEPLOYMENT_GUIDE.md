# 🚀 AmbreéNoir - GitHub Pages Deployment Guide

## ✅ Your Site is Ready for GitHub!

I've optimized your build specifically for GitHub Pages. Everything will work perfectly!

---

## 📱 **EASIEST METHOD - Using GitHub Website (Works on Mobile!)**

### **Step 1: Create New Repository**
1. Go to **github.com** (any browser)
2. Click the **"+"** icon (top right) → **"New repository"**
3. Repository name: `ambreenoir-website`
4. Make it **Public**
5. **DON'T** check "Add a README"
6. Click **"Create repository"**

### **Step 2: Upload Your Website Files**

You have **2 options** to get the files:

#### **Option A: Direct Upload (If you can access files)**
1. In your new repository, click **"uploading an existing file"**
2. Upload ALL files from the `frontend/build` folder:
   - `index.html`
   - `asset-manifest.json`
   - The entire `static` folder
3. Write commit message: "Initial commit"
4. Click **"Commit changes"**

#### **Option B: I'll Push for You (Using Standard Plan GitHub Integration)**
- If you see a "Save to GitHub" button in Emergent
- Click it and select your `ambreenoir-website` repository
- I'll push the code directly

### **Step 3: Enable GitHub Pages**
1. Go to repository **Settings** (tab at top)
2. Scroll to **"Pages"** in left sidebar
3. Under "Source":
   - Branch: **main** (or master)
   - Folder: **/ (root)**
4. Click **"Save"**
5. Wait 1-2 minutes

### **Step 4: Your Site is LIVE! 🎉**
- URL: `https://[your-username].github.io/ambreenoir-website/`
- GitHub will show the URL at the top of the Pages settings

---

## 🌐 **Connect Your Custom Domain (AmbreeNoir.com)**

### **In GitHub:**
1. Still in Settings → Pages
2. Under "Custom domain", enter: `ambreenoir.com`
3. Click **"Save"**
4. Check **"Enforce HTTPS"** (after DNS propagates)

### **In Namecheap DNS:**
1. Log into Namecheap
2. Go to Domain List → **Manage** → **Advanced DNS**
3. Add these records:

**For root domain (ambreenoir.com):**
```
Type: A Record
Host: @
Value: 185.199.108.153
TTL: Automatic

Type: A Record
Host: @
Value: 185.199.109.153
TTL: Automatic

Type: A Record
Host: @
Value: 185.199.110.153
TTL: Automatic

Type: A Record
Host: @
Value: 185.199.111.153
TTL: Automatic
```

**For www subdomain:**
```
Type: CNAME Record
Host: www
Value: [your-username].github.io
TTL: Automatic
```

4. **Remove** any conflicting A records
5. Save all changes
6. Wait 5-30 minutes for DNS propagation

---

## ✨ **What Works on GitHub Pages:**

✅ All fairy lights and twinkling animations
✅ 3D room atmosphere with candlelight
✅ All 6 service cards and pricing
✅ Smooth scrolling and navigation
✅ Mobile responsive design
✅ All hover effects and transitions
✅ Hero section with your photos
✅ About section
✅ Footer with contact info

⚠️ **Contact form** shows success notification but doesn't send emails
   - To fix: Add Formspree (free) - see instructions below

---

## 📧 **Make Contact Form Work (Optional)**

### **Using Formspree (Free - 50 submissions/month):**

1. Go to **formspree.io** → Sign up free
2. Create new form → Get your form ID (looks like: `abc123xyz`)
3. Tell me the form ID and I'll integrate it
4. Forms will send to your email automatically

### **Other Options:**
- **EmailJS** (free tier available)
- **Netlify Forms** (if you switch to Netlify)
- **GetForm** (free tier available)

---

## 🎯 **Quick Checklist:**

- [ ] Create GitHub repository
- [ ] Upload all files from `frontend/build` folder
- [ ] Enable GitHub Pages in Settings
- [ ] Wait 1-2 minutes for deployment
- [ ] Test your site at github.io URL
- [ ] (Optional) Add custom domain DNS records
- [ ] (Optional) Set up Formspree for contact form

---

## 🆘 **Troubleshooting:**

**Site shows blank page?**
- Make sure you uploaded files from `build` folder, not the whole project
- Check that `index.html` is in the root of your repository

**CSS/styling not working?**
- This is fixed! I configured the build with `"homepage": "."` 
- All paths are relative and will work on GitHub Pages

**Custom domain not working?**
- Wait 30 minutes for DNS propagation
- Verify A records are correct
- Make sure you removed conflicting DNS records

**Contact form not sending?**
- Expected - needs Formspree integration
- Or use Telegram link as primary contact (already in your site)

---

## 💰 **Cost Summary:**

- **GitHub Pages:** FREE forever ✅
- **Domain (AmbreeNoir.com):** ~$10-13/year
- **Total:** Just your domain cost!

---

## 🎉 **You're All Set!**

Your beautiful AmbreéNoir spiritual healing website will work perfectly on GitHub Pages. All the fairy lights, candlelight effects, and 3D room atmosphere are included!

Need help with any step? Just ask! 🌙✨
