/* ========================================
   Gallery & Lightbox Functionality
   ======================================== */

class Gallery {
    constructor() {
        this.galleryGrid = document.getElementById('galleryGrid');
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.lightbox = document.getElementById('lightbox');
        this.lightboxImage = document.getElementById('lightboxImage');
        this.lightboxCaption = document.getElementById('lightboxCaption');
        this.lightboxClose = document.getElementById('lightboxClose');
        this.lightboxPrev = document.getElementById('lightboxPrev');
        this.lightboxNext = document.getElementById('lightboxNext');
        this.lightboxOverlay = document.getElementById('lightboxOverlay');
        this.currentImageIndex = 0;
        this.currentFilter = 'all';
        this.images = [];
        this.filteredImages = [];

        this.init();
    }

    /**
     * Initialize gallery
     */
    init() {
        this.loadGalleryImages();
        this.setupEventListeners();
        this.renderGallery();
    }

    /**
     * Load gallery images with metadata
     */
    loadGalleryImages() {
        // Sample gallery data with categories
        const defaultImages = [
            {
                id: 1,
                category: 'portraits',
                src: 'images/placeholder.svg',
                alt: 'Professional Portrait',
                title: 'Professional Portrait - Studio Session'
            },
            {
                id: 2,
                category: 'landscapes',
                src: 'images/placeholder.svg',
                alt: 'Mountain Landscape',
                title: 'Mountain Peak at Sunrise'
            },
            {
                id: 3,
                category: 'events',
                src: 'images/placeholder.svg',
                alt: 'Wedding Reception',
                title: 'Wedding Day Celebration'
            },
            {
                id: 4,
                category: 'portraits',
                src: 'images/placeholder.svg',
                alt: 'Headshot Portrait',
                title: 'Corporate Headshot'
            },
            {
                id: 5,
                category: 'landscapes',
                src: 'images/placeholder.svg',
                alt: 'Forest Path',
                title: 'Morning Forest Walk'
            },
            {
                id: 6,
                category: 'events',
                src: 'images/placeholder.svg',
                alt: 'Corporate Event',
                title: 'Company Annual Gala'
            },
            {
                id: 7,
                category: 'portraits',
                src: 'images/placeholder.svg',
                alt: 'Family Portrait',
                title: 'Family Portrait Session'
            },
            {
                id: 8,
                category: 'landscapes',
                src: 'images/placeholder.svg',
                alt: 'Ocean Sunset',
                title: 'Golden Hour at the Beach'
            },
            {
                id: 9,
                category: 'events',
                src: 'images/placeholder.svg',
                alt: 'Birthday Party',
                title: 'Milestone Birthday Celebration'
            }
        ];

        // Load uploaded images if available
        let uploadedImages = [];
        if (window.uploadManager) {
            uploadedImages = window.uploadManager.getUploadedImages().map((img) => ({
                ...img,
                isUploaded: true,
                sourceId: img.id
            }));
        }

        // Combine uploaded and default images (uploaded first)
        this.images = [...uploadedImages, ...defaultImages];
        this.filteredImages = [...this.images];
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Filter button listeners
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.filterGallery(e));
        });

        // Lightbox listeners
        this.lightboxClose.addEventListener('click', () => this.closeLightbox());
        this.lightboxOverlay.addEventListener('click', () => this.closeLightbox());
        this.lightboxPrev.addEventListener('click', () => this.previousImage());
        this.lightboxNext.addEventListener('click', () => this.nextImage());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }

    /**
     * Filter gallery by category
     * @param {Event} e - Click event
     */
    filterGallery(e) {
        const category = e.target.dataset.filter;
        this.currentFilter = category;

        // Update active button
        this.filterButtons.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');

        // Filter images
        if (category === 'all') {
            this.filteredImages = [...this.images];
        } else {
            this.filteredImages = this.images.filter(img => img.category === category);
        }

        // Re-render gallery with animation
        this.renderGallery(true);
    }

    /**
     * Render gallery items
     * @param {boolean} animate - Add animation class
     */
    renderGallery(animate = false) {
        // Clear previous items (except preloader)
        const items = this.galleryGrid.querySelectorAll('.gallery-item');
        items.forEach(item => item.remove());

        // Hide preloader
        const preloader = this.galleryGrid.querySelector('.image-preloader');
        if (preloader) {
            preloader.style.display = 'none';
        }

        // Create gallery items
        this.filteredImages.forEach((image, index) => {
            const item = document.createElement('div');
            item.className = animate ? 'gallery-item fadeIn' : 'gallery-item';
            item.innerHTML = `
                <img 
                    src="${image.src}" 
                    alt="${image.alt}"
                    loading="lazy"
                    data-index="${index}"
                >
                <div class="gallery-overlay">
                    <div class="gallery-overlay-inner">
                        <span class="gallery-icon">📷</span>
                        <span class="gallery-label">${image.title}</span>
                    </div>
                    ${image.isUploaded ? '<button class="delete-button" aria-label="Delete uploaded photo">×</button>' : ''}
                </div>
            `;

            // Add click event to open lightbox
            item.addEventListener('click', () => this.openLightbox(index));
            this.galleryGrid.appendChild(item);

            if (image.isUploaded) {
                const deleteButton = item.querySelector('.delete-button');
                if (deleteButton) {
                    deleteButton.addEventListener('click', async (e) => {
                        e.stopPropagation();
                        await this.deleteUploadedImage(image.sourceId);
                    });
                }
            }
        });

        // Add fade in animation
        if (animate) {
            const newItems = this.galleryGrid.querySelectorAll('.gallery-item.fadeIn');
            newItems.forEach((item, i) => {
                setTimeout(() => {
                    item.classList.remove('fadeIn');
                }, i * 50);
            });
        }
    }

    /**
     * Delete an uploaded image and refresh gallery
     * @param {number} imageId - Stored image id
     */
    async deleteUploadedImage(imageId) {
        if (!window.uploadManager) return;

        await window.uploadManager.deleteImage(imageId);
        this.loadGalleryImages();
        this.renderGallery(true);
    }

    /**
     * Open lightbox at specific image
     * @param {number} index - Image index
     */
    openLightbox(index) {
        this.currentImageIndex = index;
        this.lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        this.displayImage();
    }

    /**
     * Close lightbox
     */
    closeLightbox() {
        this.lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    /**
     * Display current image in lightbox
     */
    displayImage() {
        const image = this.filteredImages[this.currentImageIndex];
        
        if (!image) return;

        this.lightboxImage.src = image.src;
        this.lightboxImage.alt = image.alt;
        this.lightboxCaption.textContent = image.title;

        // Add fade animation
        this.lightboxImage.style.animation = 'none';
        setTimeout(() => {
            this.lightboxImage.style.animation = 'fadeIn 0.3s ease-in-out';
        }, 10);
    }

    /**
     * Show next image
     */
    nextImage() {
        this.currentImageIndex = (this.currentImageIndex + 1) % this.filteredImages.length;
        this.displayImage();
    }

    /**
     * Show previous image
     */
    previousImage() {
        this.currentImageIndex = (this.currentImageIndex - 1 + this.filteredImages.length) % this.filteredImages.length;
        this.displayImage();
    }

    /**
     * Handle keyboard navigation
     * @param {KeyboardEvent} e - Keyboard event
     */
    handleKeyboard(e) {
        if (!this.lightbox.classList.contains('active')) return;

        switch (e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                this.previousImage();
                break;
            case 'ArrowRight':
                e.preventDefault();
                this.nextImage();
                break;
            case 'Escape':
                e.preventDefault();
                this.closeLightbox();
                break;
        }
    }
}

// Create placeholder images using Canvas
class PlaceholderImageGenerator {
    constructor() {
        this.init();
    }

    /**
     * Initialize placeholder image generation
     */
    init() {
        const imageDirectories = [
            'images/profile',
            'images/hero',
            'images/gallery'
        ];

        imageDirectories.forEach(dir => {
            this.createPlaceholderImagesForDirectory(dir);
        });
    }

    /**
     * Create placeholder images for a directory
     * @param {string} directory - Directory path
     */
    createPlaceholderImagesForDirectory(directory) {
        const images = [
            { name: 'profile-placeholder.jpg', width: 300, height: 300 },
            { name: 'portrait-1-placeholder.jpg', width: 400, height: 500 },
            { name: 'portrait-2-placeholder.jpg', width: 400, height: 500 },
            { name: 'portrait-3-placeholder.jpg', width: 400, height: 500 },
            { name: 'landscape-1-placeholder.jpg', width: 600, height: 400 },
            { name: 'landscape-2-placeholder.jpg', width: 600, height: 400 },
            { name: 'landscape-3-placeholder.jpg', width: 600, height: 400 },
            { name: 'event-1-placeholder.jpg', width: 500, height: 350 },
            { name: 'event-2-placeholder.jpg', width: 500, height: 350 },
            { name: 'event-3-placeholder.jpg', width: 500, height: 350 }
        ];

        images.forEach(img => {
            const imageName = `${directory}/${img.name}`;
            // Generate SVG placeholder
            const svg = this.generateSVGPlaceholder(img.width, img.height, imageName);
            const blob = new Blob([svg], { type: 'image/svg+xml' });
            const url = URL.createObjectURL(blob);
            
            // Store URL in data attribute for lazy loading
            const dataAttr = `data-placeholder-${img.name}`;
            if (!window[dataAttr]) {
                window[dataAttr] = url;
            }
        });
    }

    /**
     * Generate SVG placeholder image
     * @param {number} width - Image width
     * @param {number} height - Image height
     * @param {string} title - Image title
     * @returns {string} SVG markup
     */
    generateSVGPlaceholder(width, height, title) {
        const colors = [
            '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A',
            '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'
        ];
        const color = colors[Math.floor(Math.random() * colors.length)];

        return `
            <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:${color};stop-opacity:0.3" />
                        <stop offset="100%" style="stop-color:${color};stop-opacity:0.8" />
                    </linearGradient>
                </defs>
                <rect width="${width}" height="${height}" fill="url(#grad)"/>
                <rect width="${width}" height="${height}" fill="${color}" opacity="0.1"/>
                <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="24" text-anchor="middle" dy=".3em" fill="${color}" opacity="0.5">
                    ${width}×${height}
                </text>
            </svg>
        `;
    }
}

// Initialize gallery and placeholder generator when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new PlaceholderImageGenerator();
        window.galleryInstance = new Gallery();
    });
} else {
    new PlaceholderImageGenerator();
    window.galleryInstance = new Gallery();
}
