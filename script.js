/**
 * Image Gallery with Next/Previous Navigation
 * Comprehensive gallery implementation with multiple view modes,
 * keyboard navigation, touch gestures, and accessibility features.
 */

class ImageGallery {
    constructor() {
        this.currentImageIndex = 0;
        this.images = [];
        this.viewMode = 'single';
        this.isSlideshow = false;
        this.slideshowInterval = null;
        this.isLoading = false;
        this.favorites = new Set();
        this.touchStartX = 0;
        this.touchEndX = 0;
        this.preloadedImages = new Set();
        
        this.init();
    }

    init() {
        this.loadImages();
        this.setupElements();
        this.setupEventListeners();
        this.setupKeyboardNavigation();
        this.setupTouchGestures();
        this.setupLazyLoading();
        this.renderThumbnails();
        this.renderGridView();
        this.updateDisplay();
    }

    loadImages() {
        // Sample images with metadata
        this.images = [
            {
                id: 1,
                src: 'https://picsum.photos/seed/gallery1/1200/800.jpg',
                thumbnail: 'https://picsum.photos/seed/gallery1/150/100.jpg',
                title: 'Mountain Sunrise',
                description: 'A breathtaking view of mountains bathed in golden sunrise light.',
                category: 'Nature'
            },
            {
                id: 2,
                src: 'https://picsum.photos/seed/gallery2/1200/800.jpg',
                thumbnail: 'https://picsum.photos/seed/gallery2/150/100.jpg',
                title: 'Ocean Waves',
                description: 'Powerful ocean waves crashing against rocky shores.',
                category: 'Nature'
            },
            {
                id: 3,
                src: 'https://picsum.photos/seed/gallery3/1200/800.jpg',
                thumbnail: 'https://picsum.photos/seed/gallery3/150/100.jpg',
                title: 'Forest Path',
                description: 'A serene path winding through a dense forest.',
                category: 'Nature'
            },
            {
                id: 4,
                src: 'https://picsum.photos/seed/gallery4/1200/800.jpg',
                thumbnail: 'https://picsum.photos/seed/gallery4/150/100.jpg',
                title: 'Desert Dunes',
                description: 'Rolling sand dunes under a clear blue sky.',
                category: 'Nature'
            },
            {
                id: 5,
                src: 'https://picsum.photos/seed/gallery5/1200/800.jpg',
                thumbnail: 'https://picsum.photos/seed/gallery5/150/100.jpg',
                title: 'City Lights',
                description: 'Urban landscape illuminated by countless city lights.',
                category: 'Urban'
            },
            {
                id: 6,
                src: 'https://picsum.photos/seed/gallery6/1200/800.jpg',
                thumbnail: 'https://picsum.photos/seed/gallery6/150/100.jpg',
                title: 'Autumn Colors',
                description: 'Vibrant autumn foliage in full display.',
                category: 'Nature'
            },
            {
                id: 7,
                src: 'https://picsum.photos/seed/gallery7/1200/800.jpg',
                thumbnail: 'https://picsum.photos/seed/gallery7/150/100.jpg',
                title: 'Snowy Peaks',
                description: 'Majestic mountain peaks covered in pristine snow.',
                category: 'Nature'
            },
            {
                id: 8,
                src: 'https://picsum.photos/seed/gallery8/1200/800.jpg',
                thumbnail: 'https://picsum.photos/seed/gallery8/150/100.jpg',
                title: 'Tropical Beach',
                description: 'Pristine tropical beach with crystal clear waters.',
                category: 'Nature'
            },
            {
                id: 9,
                src: 'https://picsum.photos/seed/gallery9/1200/800.jpg',
                thumbnail: 'https://picsum.photos/seed/gallery9/150/100.jpg',
                title: 'Starry Night',
                description: 'A spectacular view of the night sky filled with stars.',
                category: 'Nature'
            },
            {
                id: 10,
                src: 'https://picsum.photos/seed/gallery10/1200/800.jpg',
                thumbnail: 'https://picsum.photos/seed/gallery10/150/100.jpg',
                title: 'Garden Paradise',
                description: 'A beautiful garden in full bloom with vibrant flowers.',
                category: 'Nature'
            }
        ];

        // Preload first few images for smoother experience
        this.preloadImages(0, 3);
    }

    setupElements() {
        this.elements = {
            mainImage: document.getElementById('mainImage'),
            prevBtn: document.getElementById('prevBtn'),
            nextBtn: document.getElementById('nextBtn'),
            imageTitle: document.getElementById('imageTitle'),
            imageDescription: document.getElementById('imageDescription'),
            imageCounter: document.getElementById('imageCounter'),
            singleView: document.getElementById('singleView'),
            gridView: document.getElementById('gridView'),
            thumbnailContainer: document.getElementById('thumbnailContainer'),
            imageGrid: document.getElementById('imageGrid'),
            lightbox: document.getElementById('lightbox'),
            lightboxImage: document.getElementById('lightboxImage'),
            lightboxTitle: document.getElementById('lightboxTitle'),
            lightboxCounter: document.getElementById('lightboxCounter'),
            lightboxClose: document.getElementById('lightboxClose'),
            lightboxPrev: document.getElementById('lightboxPrev'),
            lightboxNext: document.getElementById('lightboxNext'),
            loading: document.getElementById('loading'),
            toast: document.getElementById('toast'),
            toastMessage: document.getElementById('toastMessage'),
            toastClose: document.getElementById('toastClose'),
            downloadBtn: document.getElementById('downloadBtn'),
            shareBtn: document.getElementById('shareBtn'),
            favoriteBtn: document.getElementById('favoriteBtn'),
            fullscreenBtn: document.getElementById('fullscreenBtn'),
            slideshowBtn: document.getElementById('slideshowBtn'),
            gridViewBtn: document.getElementById('gridViewBtn')
        };
    }

    setupEventListeners() {
        // Navigation buttons
        this.elements.prevBtn.addEventListener('click', () => this.previousImage());
        this.elements.nextBtn.addEventListener('click', () => this.nextImage());

        // View toggle buttons
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const view = e.currentTarget.dataset.view;
                this.switchView(view);
            });
        });

        // Header buttons
        this.elements.fullscreenBtn.addEventListener('click', () => this.toggleFullscreen());
        this.elements.slideshowBtn.addEventListener('click', () => this.toggleSlideshow());
        this.elements.gridViewBtn.addEventListener('click', () => this.switchView('grid'));

        // Action buttons
        this.elements.downloadBtn.addEventListener('click', () => this.downloadImage());
        this.elements.shareBtn.addEventListener('click', () => this.shareImage());
        this.elements.favoriteBtn.addEventListener('click', () => this.toggleFavorite());

        // Lightbox
        this.elements.lightboxClose.addEventListener('click', () => this.closeLightbox());
        this.elements.lightboxPrev.addEventListener('click', () => this.previousImage());
        this.elements.lightboxNext.addEventListener('click', () => this.nextImage());

        // Click on main image to open lightbox
        this.elements.mainImage.addEventListener('click', () => this.openLightbox());

        // Toast close
        this.elements.toastClose.addEventListener('click', () => this.hideToast());

        // Close lightbox on background click
        this.elements.lightbox.addEventListener('click', (e) => {
            if (e.target === this.elements.lightbox) {
                this.closeLightbox();
            }
        });

        // Prevent context menu on images
        document.querySelectorAll('img').forEach(img => {
            img.addEventListener('contextmenu', (e) => e.preventDefault());
        });
    }

    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // Ignore if user is typing in an input
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                return;
            }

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
                    if (this.elements.lightbox.classList.contains('show')) {
                        this.closeLightbox();
                    } else if (this.viewMode === 'grid') {
                        this.switchView('single');
                    }
                    break;
                case ' ':
                    e.preventDefault();
                    this.toggleSlideshow();
                    break;
                case 'f':
                case 'F':
                    e.preventDefault();
                    this.toggleFullscreen();
                    break;
                case 'g':
                case 'G':
                    e.preventDefault();
                    this.switchView(this.viewMode === 'single' ? 'grid' : 'single');
                    break;
                case 'd':
                case 'D':
                    e.preventDefault();
                    this.downloadImage();
                    break;
                case 'l':
                case 'L':
                    e.preventDefault();
                    this.toggleFavorite();
                    break;
            }
        });
    }

    setupTouchGestures() {
        const imageContainer = this.elements.imageContainer;
        
        // Touch start
        imageContainer.addEventListener('touchstart', (e) => {
            this.touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        // Touch end
        imageContainer.addEventListener('touchend', (e) => {
            this.touchEndX = e.changedTouches[0].screenX;
            this.handleSwipeGesture();
        }, { passive: true });

        // Lightbox touch gestures
        const lightboxImageContainer = document.querySelector('.lightbox-image-container');
        lightboxImageContainer.addEventListener('touchstart', (e) => {
            this.touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        lightboxImageContainer.addEventListener('touchend', (e) => {
            this.touchEndX = e.changedTouches[0].screenX;
            this.handleSwipeGesture();
        }, { passive: true });
    }

    handleSwipeGesture() {
        const swipeThreshold = 50;
        const diff = this.touchStartX - this.touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                this.nextImage(); // Swipe left - next image
            } else {
                this.previousImage(); // Swipe right - previous image
            }
        }
    }

    setupLazyLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        const src = img.dataset.src;
                        if (src) {
                            img.src = src;
                            img.removeAttribute('data-src');
                            img.classList.remove('loading');
                            observer.unobserve(img);
                        }
                    }
                });
            });

            // Observe all images with data-src
            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    }

    preloadImages(startIndex, count) {
        for (let i = startIndex; i < startIndex + count && i < this.images.length; i++) {
            if (!this.preloadedImages.has(this.images[i].src)) {
                const img = new Image();
                img.src = this.images[i].src;
                this.preloadedImages.add(this.images[i].src);
            }
        }
    }

    renderThumbnails() {
        const container = this.elements.thumbnailContainer;
        container.innerHTML = '';

        this.images.forEach((image, index) => {
            const thumbnail = document.createElement('div');
            thumbnail.className = `thumbnail ${index === this.currentImageIndex ? 'active' : ''}`;
            thumbnail.dataset.index = index;
            thumbnail.setAttribute('role', 'button');
            thumbnail.setAttribute('tabindex', '0');
            thumbnail.setAttribute('aria-label', `Go to image ${index + 1}: ${image.title}`);

            const img = document.createElement('img');
            img.src = image.thumbnail;
            img.alt = image.title;
            img.loading = 'lazy';

            thumbnail.appendChild(img);
            container.appendChild(thumbnail);

            // Click event
            thumbnail.addEventListener('click', () => {
                this.goToImage(index);
            });

            // Keyboard event
            thumbnail.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.goToImage(index);
                }
            });
        });
    }

    renderGridView() {
        const grid = this.elements.imageGrid;
        grid.innerHTML = '';

        this.images.forEach((image, index) => {
            const gridItem = document.createElement('div');
            gridItem.className = 'grid-item';
            gridItem.dataset.index = index;
            gridItem.setAttribute('role', 'button');
            gridItem.setAttribute('tabindex', '0');
            gridItem.setAttribute('aria-label', `View image ${index + 1}: ${image.title}`);

            const img = document.createElement('img');
            img.src = image.thumbnail;
            img.alt = image.title;
            img.loading = 'lazy';

            const overlay = document.createElement('div');
            overlay.className = 'grid-item-overlay';

            const title = document.createElement('div');
            title.className = 'grid-item-title';
            title.textContent = image.title;

            const counter = document.createElement('div');
            counter.className = 'grid-item-counter';
            counter.textContent = `${index + 1} / ${this.images.length}`;

            overlay.appendChild(title);
            overlay.appendChild(counter);
            gridItem.appendChild(img);
            gridItem.appendChild(overlay);

            grid.appendChild(gridItem);

            // Click event
            gridItem.addEventListener('click', () => {
                this.goToImage(index);
                this.switchView('single');
            });

            // Keyboard event
            gridItem.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.goToImage(index);
                    this.switchView('single');
                }
            });
        });
    }

    updateDisplay() {
        const currentImage = this.images[this.currentImageIndex];
        
        if (!currentImage) return;

        // Show loading
        this.showLoading();

        // Update main image
        this.elements.mainImage.classList.add('loading');
        this.elements.mainImage.src = currentImage.src;
        this.elements.mainImage.alt = currentImage.title;

        // Update image info
        this.elements.imageTitle.textContent = currentImage.title;
        this.elements.imageDescription.textContent = currentImage.description;
        this.elements.imageCounter.textContent = `${this.currentImageIndex + 1} / ${this.images.length}`;

        // Update thumbnails
        document.querySelectorAll('.thumbnail').forEach((thumb, index) => {
            thumb.classList.toggle('active', index === this.currentImageIndex);
        });

        // Scroll thumbnail into view
        const activeThumbnail = document.querySelector('.thumbnail.active');
        if (activeThumbnail) {
            activeThumbnail.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }

        // Update favorite button
        this.elements.favoriteBtn.classList.toggle('active', this.favorites.has(currentImage.id));

        // Preload next and previous images
        this.preloadImages(this.currentImageIndex - 1, 3);

        // Hide loading when image loads
        this.elements.mainImage.onload = () => {
            this.hideLoading();
            this.elements.mainImage.classList.remove('loading');
        };

        // Handle image load error
        this.elements.mainImage.onerror = () => {
            this.hideLoading();
            this.elements.mainImage.classList.remove('loading');
            this.showToast('Failed to load image', 'error');
        };

        // Update lightbox if open
        if (this.elements.lightbox.classList.contains('show')) {
            this.updateLightbox();
        }
    }

    nextImage() {
        if (this.isLoading) return;
        
        this.currentImageIndex = (this.currentImageIndex + 1) % this.images.length;
        this.updateDisplay();
    }

    previousImage() {
        if (this.isLoading) return;
        
        this.currentImageIndex = (this.currentImageIndex - 1 + this.images.length) % this.images.length;
        this.updateDisplay();
    }

    goToImage(index) {
        if (this.isLoading || index < 0 || index >= this.images.length) return;
        
        this.currentImageIndex = index;
        this.updateDisplay();
    }

    switchView(view) {
        this.viewMode = view;
        
        // Update view buttons
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.view === view);
        });

        // Update view display
        if (view === 'single') {
            this.elements.singleView.style.display = 'block';
            this.elements.gridView.style.display = 'none';
            this.elements.thumbnailNav.style.display = 'block';
        } else {
            this.elements.singleView.style.display = 'none';
            this.elements.gridView.style.display = 'block';
            this.elements.thumbnailNav.style.display = 'none';
        }

        // Focus management
        if (view === 'single') {
            this.elements.mainImage.focus();
        } else {
            const activeGridItem = document.querySelector('.grid-item[data-index="' + this.currentImageIndex + '"]');
            if (activeGridItem) {
                activeGridItem.focus();
            }
        }
    }

    openLightbox() {
        const currentImage = this.images[this.currentImageIndex];
        
        this.elements.lightboxImage.src = currentImage.src;
        this.elements.lightboxImage.alt = currentImage.title;
        this.elements.lightboxTitle.textContent = currentImage.title;
        this.elements.lightboxCounter.textContent = `${this.currentImageIndex + 1} / ${this.images.length}`;
        
        this.elements.lightbox.style.display = 'flex';
        setTimeout(() => {
            this.elements.lightbox.classList.add('show');
        }, 10);

        // Stop slideshow if running
        if (this.isSlideshow) {
            this.toggleSlideshow();
        }

        // Prevent body scroll
        document.body.style.overflow = 'hidden';
    }

    closeLightbox() {
        this.elements.lightbox.classList.remove('show');
        setTimeout(() => {
            this.elements.lightbox.style.display = 'none';
        }, 300);

        // Restore body scroll
        document.body.style.overflow = '';
    }

    updateLightbox() {
        const currentImage = this.images[this.currentImageIndex];
        
        this.elements.lightboxImage.src = currentImage.src;
        this.elements.lightboxImage.alt = currentImage.title;
        this.elements.lightboxTitle.textContent = currentImage.title;
        this.elements.lightboxCounter.textContent = `${this.currentImageIndex + 1} / ${this.images.length}`;
    }

    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                this.showToast('Failed to enter fullscreen mode', 'error');
            });
        } else {
            document.exitFullscreen();
        }
    }

    toggleSlideshow() {
        this.isSlideshow = !this.isSlideshow;
        
        if (this.isSlideshow) {
            this.elements.slideshowBtn.classList.add('active');
            this.startSlideshow();
            this.showToast('Slideshow started');
        } else {
            this.elements.slideshowBtn.classList.remove('active');
            this.stopSlideshow();
            this.showToast('Slideshow stopped');
        }
    }

    startSlideshow() {
        this.slideshowInterval = setInterval(() => {
            this.nextImage();
        }, 3000); // Change image every 3 seconds
    }

    stopSlideshow() {
        if (this.slideshowInterval) {
            clearInterval(this.slideshowInterval);
            this.slideshowInterval = null;
        }
    }

    downloadImage() {
        const currentImage = this.images[this.currentImageIndex];
        
        // Create a temporary link element
        const link = document.createElement('a');
        link.href = currentImage.src;
        link.download = `${currentImage.title.replace(/\s+/g, '_')}.jpg`;
        link.target = '_blank';
        
        // Trigger download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        this.showToast('Image downloaded successfully');
    }

    shareImage() {
        const currentImage = this.images[this.currentImageIndex];
        const shareUrl = window.location.href;
        const shareText = `Check out this amazing image: ${currentImage.title}`;
        
        if (navigator.share) {
            navigator.share({
                title: currentImage.title,
                text: shareText,
                url: shareUrl
            }).then(() => {
                this.showToast('Image shared successfully');
            }).catch(() => {
                this.copyToClipboard(shareUrl);
            });
        } else {
            this.copyToClipboard(shareUrl);
        }
    }

    copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            this.showToast('Link copied to clipboard');
        }).catch(() => {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            this.showToast('Link copied to clipboard');
        });
    }

    toggleFavorite() {
        const currentImage = this.images[this.currentImageIndex];
        
        if (this.favorites.has(currentImage.id)) {
            this.favorites.delete(currentImage.id);
            this.elements.favoriteBtn.classList.remove('active');
            this.showToast('Removed from favorites');
        } else {
            this.favorites.add(currentImage.id);
            this.elements.favoriteBtn.classList.add('active');
            this.showToast('Added to favorites');
        }

        // Save favorites to localStorage
        localStorage.setItem('galleryFavorites', JSON.stringify([...this.favorites]));
    }

    showLoading() {
        this.isLoading = true;
        this.elements.loading.style.display = 'block';
    }

    hideLoading() {
        this.isLoading = false;
        this.elements.loading.style.display = 'none';
    }

    showToast(message, type = 'success') {
        this.elements.toastMessage.textContent = message;
        this.elements.toast.style.display = 'block';
        
        setTimeout(() => {
            this.elements.toast.classList.add('show');
        }, 10);

        // Auto hide after 3 seconds
        setTimeout(() => {
            this.hideToast();
        }, 3000);
    }

    hideToast() {
        this.elements.toast.classList.remove('show');
        setTimeout(() => {
            this.elements.toast.style.display = 'none';
        }, 300);
    }

    // Load favorites from localStorage
    loadFavorites() {
        const saved = localStorage.getItem('galleryFavorites');
        if (saved) {
            this.favorites = new Set(JSON.parse(saved));
        }
    }

    // Public API methods
    getCurrentImage() {
        return this.images[this.currentImageIndex];
    }

    getTotalImages() {
        return this.images.length;
    }

    addImage(image) {
        this.images.push(image);
        this.renderThumbnails();
        this.renderGridView();
    }

    removeImage(index) {
        if (index >= 0 && index < this.images.length) {
            this.images.splice(index, 1);
            this.renderThumbnails();
            this.renderGridView();
            
            // Adjust current index if necessary
            if (this.currentImageIndex >= this.images.length) {
                this.currentImageIndex = this.images.length - 1;
            }
            this.updateDisplay();
        }
    }
}

// Initialize gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const gallery = new ImageGallery();
    
    // Make gallery globally accessible for debugging
    window.imageGallery = gallery;
    
    // Load saved favorites
    gallery.loadFavorites();
    
    // Handle fullscreen changes
    document.addEventListener('fullscreenchange', () => {
        const fullscreenBtn = document.getElementById('fullscreenBtn');
        if (document.fullscreenElement) {
            fullscreenBtn.classList.add('active');
        } else {
            fullscreenBtn.classList.remove('active');
        }
    });
    
    // Handle visibility change (pause slideshow when tab is not visible)
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && gallery.isSlideshow) {
            gallery.stopSlideshow();
        } else if (!document.hidden && gallery.isSlideshow) {
            gallery.startSlideshow();
        }
    });
    
    // Handle window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            // Recalculate layout if needed
            if (gallery.viewMode === 'single') {
                gallery.updateDisplay();
            }
        }, 250);
    });
});
