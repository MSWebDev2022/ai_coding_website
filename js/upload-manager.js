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
        this.uploadPreview = document.getElementById('uploadPreview');
        this.uploadDropZone = document.getElementById('uploadDropZone');
        this.uploadedImages = [];
        this.allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
        this.useLocalStorage = false;

        this.init();
    }

    /**
     * Initialize upload manager and IndexedDB
     */
    async init() {
        await this.initDB();
        await this.loadUploadedImages();
        this.setupEventListeners();

        // If the gallery is already initialized, refresh it with uploaded images.
        if (window.galleryInstance) {
            window.galleryInstance.loadGalleryImages();
            window.galleryInstance.renderGallery(true);
        }
    }

    /**
     * Initialize IndexedDB or fallback to localStorage for storing images
     */
    initDB() {
        return new Promise((resolve) => {
            if (!window.indexedDB) {
                console.warn('IndexedDB is not supported in this browser. Using localStorage fallback.');
                this.useLocalStorage = true;
                resolve();
                return;
            }

            const request = indexedDB.open('PortfolioGalleryDB', 1);

            request.onerror = () => {
                console.warn('IndexedDB unavailable. Falling back to localStorage.', request.error);
                this.useLocalStorage = true;
                resolve();
            };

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
        this.photoInput.addEventListener('change', (e) => this.previewFiles(e.target.files));

        if (this.uploadDropZone) {
            ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(event => {
                this.uploadDropZone.addEventListener(event, (e) => this.preventDefaults(e));
            });

            this.uploadDropZone.addEventListener('dragover', () => this.highlightDropZone());
            this.uploadDropZone.addEventListener('dragleave', () => this.unhighlightDropZone());
            this.uploadDropZone.addEventListener('drop', (e) => this.handleDrop(e));
            this.uploadDropZone.addEventListener('click', () => this.photoInput.click());
            this.uploadDropZone.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.photoInput.click();
                }
            });
        }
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
     * Preview selected files before upload
     */
    previewFiles(files) {
        const selectedFiles = Array.from(files);
        this.uploadPreview.innerHTML = '';

        if (files.length === 0) {
            return;
        }

        files.forEach(file => {
            const previewItem = document.createElement('div');
            previewItem.className = 'preview-item';

            if (!this.isValidImageType(file.type)) {
                previewItem.innerHTML = `
                    <div class="preview-error">
                        <p>${file.name}</p>
                        <span>Unsupported file type. Use JPG, PNG, or WebP.</span>
                    </div>
                `;
            } else {
                const imageUrl = URL.createObjectURL(file);
                previewItem.innerHTML = `
                    <img src="${imageUrl}" alt="Preview of ${file.name}" loading="lazy" />
                    <div class="preview-meta">
                        <p>${file.name}</p>
                        <span>${(file.size / 1024).toFixed(1)} KB</span>
                    </div>
                `;
            }

            this.uploadPreview.appendChild(previewItem);
        });
    }

    /**
     * Prevent default drag/drop behavior
     */
    preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    /**
     * Highlight the drop zone when files are dragged over
     */
    highlightDropZone() {
        if (this.uploadDropZone) {
            this.uploadDropZone.classList.add('highlight');
        }
    }

    /**
     * Remove drop zone highlight
     */
    unhighlightDropZone() {
        if (this.uploadDropZone) {
            this.uploadDropZone.classList.remove('highlight');
        }
    }

    /**
     * Handle file drop event on drop zone
     */
    handleDrop(e) {
        const dt = e.dataTransfer;
        const files = Array.from(dt.files);
        if (files.length === 0) {
            return;
        }

        const dataTransfer = new DataTransfer();
        files.forEach((file) => dataTransfer.items.add(file));
        this.photoInput.files = dataTransfer.files;
        this.previewFiles(dataTransfer.files);
        this.unhighlightDropZone();
    }

    /**
     * Validate supported image mime types
     */
    isValidImageType(type) {
        return this.allowedTypes.includes(type);
    }

    /**
     * Handle file upload and storage
     */
    async handleFileUpload() {
        const files = Array.from(this.photoInput.files);
        const category = this.photoCategory.value;
        const validFiles = files.filter(file => this.isValidImageType(file.type));
        
        if (files.length === 0) {
            alert('Please select at least one photo');
            return;
        }

        if (validFiles.length === 0) {
            alert('Please select at least one supported image format (JPG, PNG, WebP).');
            return;
        }

        for (const file of validFiles) {
            try {
                // Compress and convert to data URL
                const dataUrl = await this.compressImage(file);
                const title = validFiles.length === 1 ? this.photoTitle.value : `${file.name.split('.')[0]}`;

                // Save to IndexedDB
                const imageData = {
                    src: dataUrl,
                    category: category,
                    title: title || 'Untitled Photo',
                    alt: title || 'User uploaded photo',
                    timestamp: Date.now()
                };

                await this.saveImageToDb(imageData);
            } catch (err) {
                console.error(`Error processing ${file.name}:`, err);
                alert(`Error uploading ${file.name}`);
            }
        }

        await this.loadUploadedImages();
        if (window.galleryInstance) {
            window.galleryInstance.loadGalleryImages();
            window.galleryInstance.renderGallery(true);
        }

        const skippedCount = files.length - validFiles.length;
        let message = `Successfully uploaded ${validFiles.length} photo(s)!`;
        if (skippedCount > 0) {
            message += ` ${skippedCount} unsupported file(s) were skipped.`;
        }
        alert(message);
        this.resetForm();
        this.uploadPreview.innerHTML = '';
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
     * Save image data to storage
     */
    saveImageToDb(imageData) {
        if (this.useLocalStorage) {
            return this.saveImageToLocalStorage(imageData);
        }

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['images'], 'readwrite');
            const store = transaction.objectStore('images');
            const request = store.add(imageData);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
        });
    }

    /**
     * Save image data to localStorage fallback
     */
    saveImageToLocalStorage(imageData) {
        const images = this.getLocalStorageImages();
        imageData.id = Date.now() + Math.floor(Math.random() * 1000);
        images.push(imageData);
        localStorage.setItem('PortfolioGalleryImages', JSON.stringify(images));
        return Promise.resolve(imageData.id);
    }

    /**
     * Load uploaded images from storage
     */
    loadUploadedImages() {
        if (this.useLocalStorage) {
            return new Promise((resolve) => {
                this.uploadedImages = this.getLocalStorageImages().sort((a, b) => b.timestamp - a.timestamp);
                resolve(this.uploadedImages);
            });
        }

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
     * Delete uploaded image from storage
     */
    async deleteImage(id) {
        if (this.useLocalStorage) {
            return this.deleteImageFromLocalStorage(id);
        }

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
     * Read stored image data from localStorage
     */
    getLocalStorageImages() {
        const stored = localStorage.getItem('PortfolioGalleryImages');
        return stored ? JSON.parse(stored) : [];
    }

    /**
     * Delete uploaded image from localStorage fallback
     */
    deleteImageFromLocalStorage(id) {
        return new Promise((resolve) => {
            const images = this.getLocalStorageImages().filter((img) => img.id !== id);
            localStorage.setItem('PortfolioGalleryImages', JSON.stringify(images));
            this.uploadedImages = images;
            resolve();
        });
    }

    /**
     * Reset upload form
     */
    resetForm() {
        this.photoInput.value = '';
        this.photoTitle.value = '';
        this.photoCategory.value = 'portraits';
        if (this.uploadPreview) {
            this.uploadPreview.innerHTML = '';
        }
    }
}

// Initialize upload manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.uploadManager = new UploadManager();
});
