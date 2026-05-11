# Photography Portfolio Website

A modern, responsive photography portfolio website built with vanilla HTML, CSS, and JavaScript. No frameworks required.

## Features

### Core Features
- ✨ **Responsive Design**: Fully responsive for mobile, tablet, and desktop devices
- 🌙 **Dark Theme Toggle**: Switch between light and dark themes with persistent storage
- 🖼️ **Gallery with Lightbox**: Beautiful image gallery with category filtering
- 📱 **Mobile Optimized**: Touch-friendly interface and optimized for all devices
- 🔍 **Image Lazy Loading**: Efficient image loading for better performance
- 🎯 **Smooth Scrolling**: Smooth scroll navigation and sticky navbar
- 📧 **Contact Form**: Fully functional contact form with validation
- ♿ **Accessible Design**: Semantic HTML and WCAG accessibility standards

### Advanced Features
- **Category Filtering**: Filter gallery by Portraits, Landscapes, and Events
- **Keyboard Navigation**: Use arrow keys and Escape in lightbox
- **Mobile Menu**: Hamburger menu for mobile devices
- **Form Validation**: Real-time field validation with error messages
- **Performance Optimized**: Lazy loading, optimized CSS animations, and efficient JavaScript
- **SEO Friendly**: Semantic HTML with proper meta tags
- **Print Friendly**: Optimized print styles

## Project Structure

```
portfolio/
├── index.html              # Main HTML file
├── css/
│   ├── styles.css         # Main styles and components
│   └── responsive.css     # Media queries and responsive styles
├── js/
│   ├── theme.js           # Dark theme toggle functionality
│   ├── gallery.js         # Gallery and lightbox functionality
│   └── script.js          # Main navigation and form handling
├── images/
│   ├── hero/              # Hero section images
│   ├── gallery/           # Gallery images
│   └── profile/           # Profile images
└── README.md              # This file
```

## Getting Started

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **No dependencies required!** Just open `index.html` in your browser or use a local server.

### Using a Local Server (Recommended)

For better performance and to avoid CORS issues with lazy loading, use a local server:

**Using Python:**
```bash
# Python 3.x
python -m http.server 8000

# Python 2.x
python -m SimpleHTTPServer 8000
```

**Using Node.js (http-server):**
```bash
npm install -g http-server
http-server
```

**Using VS Code Live Server:**
- Install the Live Server extension
- Right-click `index.html` and select "Open with Live Server"

Then open `http://localhost:8000` in your browser.

## Customization

### Colors & Theme

Edit the CSS variables in `css/styles.css`:

```css
:root {
    --primary-dark: #1a1a1a;
    --primary-light: #ffffff;
    --accent-color: #ff6b6b;
    /* ... more variables */
}
```

### Profile Information

Edit the following sections in `index.html`:

1. **Logo**: Change "AM Photography" in navbar
2. **Name & Title**: Update hero section text
3. **About Section**: Modify bio and stats
4. **Social Links**: Update footer links

### Gallery Images

Add your images to `images/gallery/` and update the gallery data in `js/gallery.js`:

```javascript
this.images = [
    {
        id: 1,
        category: 'portraits',
        src: 'images/gallery/your-image.jpg',
        alt: 'Image description',
        title: 'Image title'
    },
    // ... more images
];
```

### Contact Form Handling

Currently, the form submission is simulated. To connect to a real backend:

1. Update the `submitForm()` method in `js/script.js`
2. Use `fetch()` API to send data to your server:

```javascript
submitForm(formData) {
    fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        // Handle success
    })
    .catch(error => {
        // Handle error
    });
}
```

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari 12+, Chrome Mobile latest

## Performance Optimization

The site includes several performance optimizations:

1. **Lazy Loading**: Images are loaded only when visible in viewport
2. **CSS Animations**: Hardware-accelerated transforms for smooth animations
3. **Passive Event Listeners**: Smooth scroll performance
4. **Minimal JavaScript**: No frameworks, just vanilla JS
5. **Optimized Images**: Use compressed images in `images/` directory

### Image Optimization Tips

1. **Compress images** using tools like:
   - TinyPNG (https://tinypng.com)
   - ImageOptim (Mac)
   - FileOptimizer (Windows)

2. **Use modern formats**:
   - WebP for better compression
   - JPEG for photographs
   - PNG for transparent images

3. **Resize images** to match display size

### Recommended Image Sizes

- **Hero Profile**: 150px × 150px
- **Gallery Items**: 400-600px × 400-600px (based on aspect ratio)
- **About Section**: 500px × 600px
- **Profile Picture**: 300px × 300px

## Accessibility Features

- ✓ Semantic HTML tags (`<nav>`, `<section>`, `<article>`, `<footer>`)
- ✓ ARIA labels for buttons and interactive elements
- ✓ Color contrast meets WCAG AA standards
- ✓ Keyboard navigation support (Tab, Enter, Arrow keys, Escape)
- ✓ Focus indicators on interactive elements
- ✓ Alt text for all images
- ✓ Form field labels and error messages
- ✓ Prefers Reduced Motion support

## Future Enhancement Options

### Backend Integration
- Add a database for dynamic gallery images
- Implement actual contact form email sending
- Create admin panel for content management
- Add user authentication

### Features to Add
- Image metadata display (camera settings, location)
- Client testimonials section
- Blog/Portfolio posts
- Image search/filtering
- Advanced image editing options
- Portfolio download feature

### Technical Improvements
- Convert to Progressive Web App (PWA)
- Add service worker for offline functionality
- Implement image optimization pipeline
- Add analytics tracking
- Convert to JAMstack with static site generator

## Deployment

### GitHub Pages
```bash
# Push to GitHub repository
git push origin main
# Enable GitHub Pages in repository settings
```

### Netlify
1. Connect your GitHub repository
2. Set build command: (leave empty for static site)
3. Deploy

### Traditional Hosting
1. Upload files to your web server via FTP
2. Ensure `.htaccess` permissions if needed
3. Access via your domain

## File Size Reference

- HTML: ~8 KB
- CSS: ~15 KB (combined)
- JavaScript: ~18 KB (combined, unminified)
- Total with images: Depends on image optimization

For production, consider minifying CSS and JavaScript:
- Use CSSNano for CSS
- Use Terser or UglifyJS for JavaScript
- Use Gzip compression on server

## Troubleshooting

### Images not loading
- Check image paths in HTML and JavaScript
- Ensure images are in correct directories
- Use browser DevTools to check for 404 errors

### Dark theme not working
- Check localStorage is enabled in browser
- Clear browser cache and localStorage
- Check browser console for JavaScript errors

### Contact form not submitting
- Check browser console for errors
- Ensure form validation passes
- For real backend, check API endpoint

### Smooth scroll not working
- Check CSS `scroll-behavior` support in browser
- JavaScript polyfill is included for older browsers

## Code Quality

- Clean, well-commented code
- Follows modern JavaScript practices (ES6+)
- BEM-like naming convention for CSS classes
- Responsive design patterns
- Progressive enhancement approach

## License

Free to use and modify for personal and commercial projects.

## Credits

- Font: Segoe UI, system fonts fallback
- Icons: Unicode emoji
- Design inspiration from modern portfolio websites

## Support & Contribution

For issues, improvements, or feature requests, please create an issue or submit a pull request.

---

**Created with ❤️ for photographers and creatives**

Last updated: 2024
