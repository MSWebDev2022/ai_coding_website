/* ========================================
   Photo Upload Manager
   Handles file uploads, storage, and retrieval
   ======================================== */

class UploadManager {
    constructor() {
        this.db = null;
        this.uploadToggleBtn = document.getElementById('uploadToggleBtn');
        this.uploadFormContainer = document.getElementById('uploadFormContainer');
        this.uploadCancelBtn = document.getElementById('uploadCancelBtn');
        this.uploadBtn = document.getElementById('uploadBtn');
        this.photoInput = document.getElementById('photoInput');
        this.photoCategory = document.getElementById('photoCategory');
        this.photoTitle = document.getElementById('photoTitle');
        this.uploadedImages = [];

        this.init();
    }

    /**
     * Initialize upload manager and IndexedDB
     */
    async init() {
        await this.initDB();
        await this.loadUploadedImages();
        this.setupEventListeners();
    }

    /**
     * Initialize IndexedDB for storing images
     */
    initDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open('PortfolioGalleryDB', 1);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => {
                this.db = request.result;
                resolve();
            };

            request.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains('images')) {
                    db.createObjectStore('images', { keyPath: 'id', autoIncrement: true });
                }
            };
        });
    }

    /**
     * Setup event listeners for upload form
     */
    setupEventListeners() {
        this.uploadToggleBtn.addEventListener('click', () => this.toggleUploadForm());
        this.uploadCancelBtn.addEventListener('click', () => this.toggleUploadForm());
        this.uploadBtn.addEventListener('click', () => this.handleFileUpload());
        this.photoInput.addEventListener('change', (e) => this.previewFiles(e));
    }

    /**
     * Toggle upload form visibility
     */
    toggleUploadForm() {
        const isHidden = this.uploadFormContainer.style.display === 'none';
        this.uploadFormContainer.style.display = isHidden ? 'block' : 'none';
        
        if (!isHidden) {
            this.resetForm();
        }
    }

    /**
     * Preview selected files
     */
    previewFiles(e) {
        const files = Array.from(e.target.files);
        console.log(`Selected ${files.length} file(s)`);
    }

    /**
     * Handle file upload and storage
     */
    async handleFileUpload() {
        const files = Array.from(this.photoInput.files);
        const category = this.photoCategory.value;
        
        if (files.length === 0) {
            alert('Please select at least one photo');
            return;
        }

        for (const file of files) {
            if (!file.type.startsWith('image/')) {
                alert(`${file.name} is not an image file`);
                continue;
            }

            try {
                // Compress and convert to data URL
                const dataUrl = await this.compressImage(file);
                const title = files.length === 1 ? this.photoTitle.value : `${file.name.split('.')[0]}`;

                // Save to IndexedDB
                const imageData = {
                    src: dataUrl,
                    category: category,
                    title: title || 'Untitled Photo',
                    alt: title || 'User uploaded photo',
                    timestamp: Date.now()
                };

                await this.saveImageToDb(imageData);
                
                // Reload gallery
                if (window.galleryInstance) {
                    await this.loadUploadedImages();
                    window.galleryInstance.loadGalleryImages();
                    window.galleryInstance.renderGallery(true);
                }
            } catch (err) {
                console.error(`Error processing ${file.name}:`, err);
                alert(`Error uploading ${file.name}`);
            }
        }

        alert(`Successfully uploaded ${files.length} photo(s)!`);
        this.resetForm();
        this.toggleUploadForm();
    }

    /**
     * Compress image using Canvas
     */
    compressImage(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    let width = img.width;
                    let height = img.height;
                    const maxWidth = 1200;
                    const maxHeight = 1200;

                    if (width > height) {
                        if (width > maxWidth) {
                            height = Math.round((height * maxWidth) / width);
                            width = maxWidth;
                        }
                    } else {
                        if (height > maxHeight) {
                            width = Math.round((width * maxHeight) / height);
                            height = maxHeight;
                        }
                    }

                    canvas.width = width;
                    canvas.height = height;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, width, height);

                    // Convert to JPEG with compression
                    resolve(canvas.toDataURL('image/jpeg', 0.8));
                };
                img.onerror = reject;
                img.src = e.target.result;
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    /**
     * Save image data to IndexedDB
     */
    saveImageToDb(imageData) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['images'], 'readwrite');
            const store = transaction.objectStore('images');
            const request = store.add(imageData);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
        });
    }

    /**
     * Load uploaded images from IndexedDB
     */
    loadUploadedImages() {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['images'], 'readonly');
            const store = transaction.objectStore('images');
            const request = store.getAll();

            request.onerror = () => reject(request.error);
            request.onsuccess = () => {
                this.uploadedImages = request.result.sort((a, b) => b.timestamp - a.timestamp);
                resolve(this.uploadedImages);
            };
        });
    }

    /**
     * Get all uploaded images
     */
    getUploadedImages() {
        return this.uploadedImages;
    }

    /**
     * Delete uploaded image
     */
    async deleteImage(id) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['images'], 'readwrite');
            const store = transaction.objectStore('images');
            const request = store.delete(id);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => {
                this.uploadedImages = this.uploadedImages.filter(img => img.id !== id);
                resolve();
            };
        });
    }

    /**
     * Reset upload form
     */
    resetForm() {
        this.photoInput.value = '';
        this.photoTitle.value = '';
        this.photoCategory.value = 'portraits';
    }
}

// Initialize upload manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.uploadManager = new UploadManager();
});
