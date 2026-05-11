# ✨ Quick Reference - How to Add Your Images

## 🎯 Where to Find Everything

### Your Profile Picture
**Location on website:** Hero section (top) + About Me section  
**HTML location:** `index.html` - lines 52 & 120  
**Current file:** `images/profile/profile-placeholder.jpg`

**To change:**
1. Replace `profile-placeholder.jpg` in `images/profile/` folder
2. Or upload your own image (e.g., `images/profile/my-photo.jpg`)
3. Update both lines in HTML:
```html
<img src="images/profile/your-image-name.jpg" alt="Profile" ...>
```

---

## 🖼️ Gallery Photos

**Location on website:** "My Work" section (below hero)  
**HTML location:** `js/gallery.js` - inside `loadGalleryImages()` method  
**Max size:** 1MB per image recommended

**To add a photo:**
1. Upload your photo to `images/gallery/` folder
2. Open `js/gallery.js`
3. Find this section:
```javascript
this.images = [
    // ... existing photos ...
]
```
4. Add your photo before the closing `]`:
```javascript
{
    id: 10,  // Use a unique number
    category: 'portraits',  // Choose: portraits, landscapes, events
    src: 'images/gallery/your-photo.jpg',
    alt: 'Short description',
    title: 'Photo title for lightbox'
}
```

---

## 📁 Projects Section

**Location on website:** Between Gallery and About Me  
**HTML location:** `index.html` - lines 87-145  

**To add a project:**
1. Open `index.html`
2. Find the `<!-- PROJECTS SECTION -->` comment
3. Copy one of the existing project cards and modify:
```html
<div class="project-card">
    <div class="project-image">
        <img src="images/gallery/your-image.jpg" alt="Project name" loading="lazy">
        <div class="project-overlay">
            <h4>Project Title</h4>
            <p>Short tagline</p>
        </div>
    </div>
    <div class="project-info">
        <h3>Project Title</h3>
        <p>Detailed description of your project...</p>
        <span class="project-category">Category Name</span>
    </div>
</div>
```

---

## 📊 About Section

**Bio:** `index.html` - line 121  
**Stats:** `index.html` - lines 129-140  

Update your name, bio text, and stats (projects, clients, years experience)

---

## 🎨 What's New

✅ **New Projects Section** - Display featured portfolio projects  
✅ **Projects Navigation** - Added "Projects" link in navbar  
✅ **4 Sample Projects** - Ready to customize with your work  
✅ **Category Tags** - Label each project (Weddings, Landscapes, etc.)  
✅ **Hover Effects** - Beautiful overlay animations on hover  
✅ **Responsive Design** - Works on all devices  

---

## 📝 Image File Checklist

Before adding images, make sure:
- [ ] Image is in correct folder (`images/profile/`, `images/gallery/`)
- [ ] File format is JPG, PNG, or WebP
- [ ] File size is under 1MB
- [ ] Filename has no spaces (use hyphens: `my-photo.jpg`)
- [ ] Image path in HTML/JS matches exactly
- [ ] Added unique `id` for each gallery image

---

## 🚀 Testing Your Changes

1. Save all file changes
2. Refresh browser (Ctrl+R or Cmd+R)
3. Clear cache if images don't show (Ctrl+Shift+Delete)
4. Check console for errors (F12)

---

## 📞 Common Questions

**Q: My images aren't showing?**  
A: Check the file path matches exactly, and image exists in folder

**Q: Which categories can I use in gallery?**  
A: `'portraits'`, `'landscapes'`, `'events'`

**Q: Can I add more than 4 projects?**  
A: Yes! Just copy the project card template and add more

**Q: Where do I change the theme colors?**  
A: `css/styles.css` - find `:root {` at the top

---

## 📂 File Structure Reference

```
portfolio/
├── index.html                          # Edit: Projects, About, Profile
├── js/
│   └── gallery.js                      # Edit: Add gallery photos here
├── css/
│   ├── styles.css                      # CSS styling (colors, layout)
│   └── responsive.css                  # Mobile responsive styles
├── images/
│   ├── profile/
│   │   └── profile-placeholder.jpg     # Your profile picture
│   └── gallery/
│       ├── portrait-1-placeholder.jpg
│       ├── landscape-1-placeholder.jpg
│       └── [Add your photos here]
├── CUSTOMIZATION_GUIDE.md              # Full detailed guide
└── README.md                           # Original documentation
```

---

## ⚡ Quick Start Template

### Add a new gallery photo:
```javascript
// In js/gallery.js, inside this.images = [ ... ]
{
    id: 10,
    category: 'portraits',
    src: 'images/gallery/my-portrait.jpg',
    alt: 'My first portrait',
    title: 'My Portrait - Professional Shoot'
}
```

### Add a new project card:
```html
<!-- In index.html, inside .projects-grid -->
<div class="project-card">
    <div class="project-image">
        <img src="images/gallery/project-photo.jpg" alt="My Project" loading="lazy">
        <div class="project-overlay">
            <h4>My Project Title</h4>
            <p>Amazing work</p>
        </div>
    </div>
    <div class="project-info">
        <h3>My Project Title</h3>
        <p>Description of the project and what makes it special.</p>
        <span class="project-category">Category</span>
    </div>
</div>
```

---

**Need more help? See CUSTOMIZATION_GUIDE.md for detailed instructions!** 📖
