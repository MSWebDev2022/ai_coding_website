# 📸 Michael's Photography Portfolio - Customization Guide

## Quick Start: Adding Your Images & Projects

### 1. 🎯 ADD YOUR PROFILE PICTURE

#### Location on Website:
- **Hero Section** (top of homepage)
- **About Me Section** (profile area)

#### How to Add:
1. **Prepare your image:**
   - Recommended size: 300×300 pixels (square is best)
   - Format: JPG, PNG, or WebP
   - File size: Keep under 500KB for faster loading

2. **Upload the image:**
   - Go to folder: `images/profile/`
   - Replace or add your image named: `profile-placeholder.jpg`
   - Or create a new image with your own filename

3. **Update the HTML:**
   - Open `index.html` in your editor
   - Find these two lines and replace the filename:
   
   ```html
   <!-- In Hero Section (around line 52) -->
   <img src="images/profile/profile-placeholder.jpg" alt="Profile" class="hero-profile-image" loading="lazy">
   
   <!-- In About Section (around line 120) -->
   <img src="images/profile/profile-placeholder.jpg" alt="Profile picture" loading="lazy">
   ```
   
   - Change `profile-placeholder.jpg` to your image filename

**Example:**
```html
<!-- If your image is named "michael.jpg" -->
<img src="images/profile/michael.jpg" alt="Profile" class="hero-profile-image" loading="lazy">
```

---

### 2. 🖼️ ADD PHOTOS TO GALLERY

#### Location on Website:
- **Gallery Section** (filtered by: Portraits, Landscapes, Events)

#### How to Add:

1. **Prepare your images:**
   - Recommended size: 600×400 pixels or larger
   - Format: JPG, PNG, or WebP
   - File size: Keep under 1MB each for optimal loading

2. **Upload the images:**
   - Go to folder: `images/gallery/`
   - Add your photos here

3. **Update the gallery data:**
   - Open file: `js/gallery.js`
   - Find the `loadGalleryImages()` method
   - Look for this section:
   
   ```javascript
   this.images = [
       {
           id: 1,
           category: 'portraits',
           src: 'images/gallery/portrait-1-placeholder.jpg',
           alt: 'Professional Portrait',
           title: 'Professional Portrait - Studio Session'
       },
       // ... more images
   ];
   ```

4. **Add your own images:**
   
   ```javascript
   // Add this entry to the array:
   {
       id: 10,
       category: 'portraits',  // Choose: 'portraits', 'landscapes', or 'events'
       src: 'images/gallery/your-image-name.jpg',
       alt: 'Your image description',
       title: 'Your image title'
   }
   ```

**Example - Adding Wedding Photos:**
```javascript
{
    id: 10,
    category: 'events',
    src: 'images/gallery/wedding-ceremony.jpg',
    alt: 'Wedding ceremony moment',
    title: 'Sarah & John Wedding - Ceremony'
},
{
    id: 11,
    category: 'events',
    src: 'images/gallery/wedding-reception.jpg',
    alt: 'Reception dancing',
    title: 'Sarah & John Wedding - Reception Dance'
}
```

**Important:**
- Make sure each `id` is unique
- Choose the correct `category`: `'portraits'`, `'landscapes'`, or `'events'`
- The filter buttons will automatically show/hide images based on category

---

### 3. 📁 ADD YOUR PROJECTS

#### Location on Website:
- **Projects Section** (between Gallery and About)

#### How to Add:

1. **Open:** `index.html`

2. **Find the Projects Section** (around line 87-145)

3. **Add a new project card:**
   
   ```html
   <!-- Copy and paste this template -->
   <div class="project-card">
       <div class="project-image">
           <img src="images/gallery/your-project-image.jpg" alt="Your Project Title" loading="lazy">
           <div class="project-overlay">
               <h4>Your Project Title</h4>
               <p>Short description</p>
           </div>
       </div>
       <div class="project-info">
           <h3>Your Project Title</h3>
           <p>Detailed description of your project, what makes it special, and why you're proud of it.</p>
           <span class="project-category">Category</span>
       </div>
   </div>
   ```

4. **Fill in your details:**
   - Replace `your-project-image.jpg` with your image path
   - Update the titles and descriptions
   - Choose a category (optional): Weddings, Landscapes, Portraits, Events, etc.

**Example - Adding a Portrait Project:**
```html
<div class="project-card">
    <div class="project-image">
        <img src="images/gallery/headshot-series.jpg" alt="Corporate Headshots" loading="lazy">
        <div class="project-overlay">
            <h4>Corporate Headshots</h4>
            <p>Professional portraits for LinkedIn</p>
        </div>
    </div>
    <div class="project-info">
        <h3>Corporate Headshots</h3>
        <p>Professional headshot photography for corporate professionals and business owners. Clean studio backgrounds with professional lighting.</p>
        <span class="project-category">Portraits</span>
    </div>
</div>
```

---

### 4. 🎨 EDIT YOUR BIO & STATS

#### Location on Website:
- **About Me Section**

#### How to Change:

1. **Open:** `index.html`

2. **Find About Section** (around line 120-150)

3. **Update your name & bio:**
   
   ```html
   <h3>Hello, I'm Michael, you can call me Kel!</h3>
   <p>
       Your bio text here...
   </p>
   ```

4. **Update your stats:**
   
   ```html
   <div class="about-stats">
       <div class="stat">
           <h4>500+</h4>
           <p>Projects Completed</p>
       </div>
       <div class="stat">
           <h4>1000+</h4>
           <p>Happy Clients</p>
       </div>
       <div class="stat">
           <h4>10+</h4>
           <p>Years Experience</p>
       </div>
   </div>
   ```

---

### 5. 📝 CUSTOMIZE OTHER SECTIONS

#### Hero Section (Homepage):
- **File:** `index.html` (around line 40-55)
- Change: Subtitle, button text, main title

#### Contact Section:
- **File:** `index.html` (around line 170)
- Update: Contact description, social links in footer

#### Footer:
- **File:** `index.html` (last section)
- Update: Copyright year, social media links

---

## 📂 File Structure & Image Locations

```
portfolio/
├── images/
│   ├── profile/           ← Your profile pictures go here
│   │   └── profile-placeholder.jpg
│   ├── gallery/           ← Your gallery photos go here
│   │   ├── portrait-1-placeholder.jpg
│   │   ├── landscape-1-placeholder.jpg
│   │   └── event-1-placeholder.jpg
│   └── hero/             ← Hero section images (optional)
├── js/
│   └── gallery.js        ← Add gallery photo details here
├── css/
│   ├── styles.css
│   └── responsive.css
└── index.html            ← Main file (edit profile, projects, about)
```

---

## 🎯 Best Practices for Your Images

### Image Optimization
1. **Compress your images** before uploading (use TinyPNG.com or ImageOptim)
2. **Use correct dimensions:**
   - Profile: 300×300 or 400×400 pixels
   - Gallery: 600×400 or larger
   - Projects: 600×400 pixels recommended

3. **File formats:**
   - JPG: Best for photos (smaller file size)
   - PNG: For transparent images
   - WebP: Best compression (if you want cutting-edge)

### Image Organization
1. **Name your files clearly:**
   - ✓ `wedding-bride-portrait.jpg`
   - ✓ `sunset-ocean-landscape.jpg`
   - ✗ `photo_123.jpg`

2. **Keep file sizes reasonable:**
   - Aim for: 100-300KB per image
   - Maximum: 1MB per image

3. **Alt text matters:**
   - Write descriptive alt text in the code
   - Example: `alt="Bride walking down the aisle"`
   - This helps with accessibility and SEO

---

## 🔧 Common Tasks

### Task: Remove a Gallery Photo
1. Open `js/gallery.js`
2. Find the image entry with id matching the photo
3. Delete the entire object (from `{` to `}`)

### Task: Change Gallery Categories
In `js/gallery.js`, change `category: 'portraits'` to:
- `'portraits'` - for people/headshots
- `'landscapes'` - for nature/outdoor
- `'events'` - for weddings/parties/corporate

### Task: Change Website Colors
1. Open `css/styles.css`
2. Find `:root {` at the top
3. Modify these colors:
```css
--accent-color: #ff6b6b;     /* Red/Pink - Buttons, highlights */
--primary-dark: #1a1a1a;     /* Dark theme background */
--primary-light: #ffffff;    /* Light theme background */
```

### Task: Change Page Title
1. Open `index.html`
2. Find: `<title>Michael - Photography Portfolio</title>`
3. Change to: `<title>Your Name - Photography Portfolio</title>`

---

## 📱 Testing Your Changes

After adding images or making changes:

1. **Refresh your browser** (Ctrl+R or Cmd+R)
2. **Clear browser cache** if images don't update (Ctrl+Shift+Delete)
3. **Test on mobile** - Resize your browser or use phone
4. **Check the console** for errors (F12 → Console tab)

---

## 🚀 Uploading to the Web

When you're ready to publish your portfolio:

1. **GitHub Pages** (Free):
   - Push files to GitHub
   - Enable GitHub Pages in settings

2. **Netlify** (Free):
   - Drag & drop your portfolio folder
   - Get a live URL instantly

3. **Your own domain:**
   - Use FTP to upload files
   - Follow your hosting provider's instructions

---

## ❓ Troubleshooting

**Images not showing?**
- Check the file path matches exactly
- Ensure images are in the correct folder
- Clear browser cache

**Gallery filter not working?**
- Check the `category` value matches: `'portraits'`, `'landscapes'`, or `'events'`
- Ensure each image has an id in `js/gallery.js`

**Dark theme not working?**
- Make sure JavaScript is enabled
- Check browser console for errors

---

## 💡 Tips for Better Results

1. **Use consistent image styles** - Same lighting, similar color tone
2. **Group related photos** - Put similar work in same category
3. **Write good captions** - Help visitors understand your work
4. **Update regularly** - Add new projects as you complete them
5. **Keep images compressed** - Better loading speed = better user experience

---

## 📞 Need Help?

If something doesn't work:
1. Check browser console (F12)
2. Look for error messages
3. Verify file paths are correct
4. Make sure image files actually exist in the folder
5. Test in a different browser

---

**Happy creating! 🎉**

Your portfolio is ready to showcase your amazing photography work!
