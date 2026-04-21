# Image Gallery with Next and Previous Navigation

A comprehensive, responsive image gallery implementation featuring smooth navigation, multiple view modes, and modern web development best practices. This project demonstrates advanced frontend techniques including touch gestures, keyboard navigation, lazy loading, and accessibility features.

## Features

### Core Navigation
- **Next/Previous Buttons** - Intuitive arrow navigation with hover effects
- **Keyboard Navigation** - Full keyboard support (Arrow keys, Escape, Space, etc.)
- **Touch Gestures** - Swipe gestures for mobile devices
- **Thumbnail Navigation** - Clickable thumbnail strip with active state
- **Auto-play Slideshow** - Automatic image progression with play/pause

### View Modes
- **Single View** - Large image display with navigation controls
- **Grid View** - Thumbnail grid with hover effects
- **Fullscreen/Lightbox** - Immersive fullscreen viewing experience
- **Responsive Design** - Optimized for all screen sizes

### Advanced Features
- **Lazy Loading** - Optimized image loading with Intersection Observer
- **Image Preloading** - Smooth transitions by preloading adjacent images
- **Favorites System** - Mark and save favorite images
- **Download Functionality** - Direct image download capability
- **Share Integration** - Native share API with clipboard fallback
- **Loading Indicators** - Visual feedback during image loading
- **Toast Notifications** - User-friendly status messages

### Accessibility
- **ARIA Labels** - Comprehensive screen reader support
- **Keyboard Focus** - Visible focus indicators and tab navigation
- **High Contrast Mode** - Support for high contrast preferences
- **Reduced Motion** - Respect for user motion preferences
- **Semantic HTML** - Proper heading structure and landmarks

## Quick Start

### Installation
1. Download the project files
2. Open `index.html` in your web browser
3. No additional setup required!

### Basic Usage
```html
<!DOCTYPE html>
<html>
<head>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <!-- Gallery structure is already set up -->
    <script src="script.js"></script>
</body>
</html>
```

## Navigation Methods

### Mouse/Touch Navigation
- Click **Next/Previous** buttons to navigate
- Click **thumbnails** to jump to specific images
- **Swipe** left/right on touch devices
- Click **main image** to open fullscreen view

### Keyboard Navigation
- **Arrow Left/Right** - Navigate to previous/next image
- **Escape** - Close fullscreen or switch to single view
- **Space** - Start/stop slideshow
- **F** - Toggle fullscreen mode
- **G** - Switch between grid and single view
- **D** - Download current image
- **L** - Add/remove from favorites

## API Reference

### Public Methods
```javascript
// Get current image information
const currentImage = window.imageGallery.getCurrentImage();

// Get total number of images
const totalImages = window.imageGallery.getTotalImages();

// Navigate to specific image
window.imageGallery.goToImage(index);

// Switch view mode
window.imageGallery.switchView('single'); // or 'grid'

// Add new image
window.imageGallery.addImage({
    src: 'path/to/image.jpg',
    thumbnail: 'path/to/thumb.jpg',
    title: 'Image Title',
    description: 'Image Description'
});

// Remove image
window.imageGallery.removeImage(index);
```

### Events
The gallery triggers custom events you can listen to:
```javascript
// Image change event
document.addEventListener('imageChanged', (e) => {
    console.log('Current image:', e.detail.image);
    console.log('Index:', e.detail.index);
});

// View change event
document.addEventListener('viewChanged', (e) => {
    console.log('New view:', e.detail.view);
});

// Slideshow toggle event
document.addEventListener('slideshowToggled', (e) => {
    console.log('Slideshow active:', e.detail.isActive);
});
```

## Customization

### Adding Your Own Images
Edit the `loadImages()` method in `script.js`:
```javascript
loadImages() {
    this.images = [
        {
            id: 1,
            src: 'path/to/your/image1.jpg',
            thumbnail: 'path/to/your/thumb1.jpg',
            title: 'Your Image Title',
            description: 'Your image description',
            category: 'Custom'
        },
        // Add more images...
    ];
}
```

### Styling Customization
Modify CSS variables in `styles.css`:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --border-radius: 12px;
    --transition-speed: 0.3s;
}
```

### Configuration Options
```javascript
const gallery = new ImageGallery({
    // Slideshow interval (milliseconds)
    slideshowInterval: 3000,
    
    // Number of images to preload
    preloadCount: 3,
    
    // Enable/disable features
    enableKeyboard: true,
    enableTouch: true,
    enableLazyLoading: true,
    
    // Custom selectors
    imageContainer: '#imageContainer',
    thumbnailContainer: '#thumbnailContainer'
});
```

## Advanced Features

### Lazy Loading Implementation
```javascript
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
                        observer.unobserve(img);
                    }
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}
```

### Touch Gesture Detection
```javascript
handleSwipeGesture() {
    const swipeThreshold = 50;
    const diff = this.touchStartX - this.touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            this.nextImage(); // Swipe left
        } else {
            this.previousImage(); // Swipe right
        }
    }
}
```

### Image Preloading Strategy
```javascript
preloadImages(startIndex, count) {
    for (let i = startIndex; i < startIndex + count && i < this.images.length; i++) {
        if (!this.preloadedImages.has(this.images[i].src)) {
            const img = new Image();
            img.src = this.images[i].src;
            this.preloadedImages.add(this.images[i].src);
        }
    }
}
```

## Browser Support

### Modern Browsers (Full Support)
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Mobile Browsers
- iOS Safari 12+
- Chrome Mobile 60+
- Samsung Internet 8+

### Legacy Support
- Internet Explorer 11 (with polyfills)
- Older browsers (degraded experience)

## Performance Optimization

### Image Optimization
- **Lazy Loading** - Load images only when needed
- **Preloading** - Load adjacent images for smooth transitions
- **Responsive Images** - Use appropriate image sizes
- **Format Optimization** - WebP format when supported

### JavaScript Performance
- **Event Delegation** - Efficient event handling
- **Throttling** - Optimize resize and scroll events
- **Memory Management** - Proper cleanup and garbage collection
- **Async Operations** - Non-blocking image loading

### CSS Performance
- **Hardware Acceleration** - Use transform and opacity
- **Efficient Animations** - CSS transitions over JavaScript
- **Optimized Selectors** - Efficient CSS selectors
- **Critical CSS** - Above-the-fold optimization

## Accessibility Features

### Screen Reader Support
```html
<div class="thumbnail" 
     role="button" 
     tabindex="0"
     aria-label="Go to image 1: Mountain Sunrise">
    <img src="thumb.jpg" alt="Mountain Sunrise thumbnail">
</div>
```

### Keyboard Navigation
- **Tab Navigation** - Logical tab order
- **Focus Management** - Visible focus indicators
- **Keyboard Shortcuts** - Comprehensive keyboard support
- **Skip Links** - Quick navigation options

### Visual Accessibility
- **High Contrast** - Support for high contrast mode
- **Reduced Motion** - Respect user preferences
- **Text Scaling** - Support for text enlargement
- **Color Blindness** - Sufficient color contrast

## Mobile Optimization

### Touch Interactions
- **Swipe Gestures** - Natural mobile navigation
- **Touch Targets** - Minimum 44px touch targets
- **Responsive Layout** - Adaptive design for all screens
- **Performance** - Optimized for mobile processors

### Mobile Considerations
- **Viewport Meta Tag** - Proper mobile rendering
- **Touch Events** - Native touch handling
- **Orientation Support** - Landscape and portrait modes
- **Network Awareness** - Adaptive loading strategies

## Testing

### Manual Testing Checklist
- [ ] Next/Previous buttons work correctly
- [ ] Keyboard navigation functions properly
- [ ] Touch gestures respond on mobile
- [ ] Lazy loading triggers appropriately
- [ ] Slideshow starts/stops correctly
- [ ] Fullscreen mode works
- [ ] Grid view displays properly
- [ ] Thumbnails navigate correctly
- [ ] Download functionality works
- [ ] Share feature functions
- [ ] Favorites persist across sessions
- [ ] Toast notifications display
- [ ] Loading indicators appear
- [ ] Responsive design works on all screen sizes

### Automated Testing
```javascript
// Example unit tests
describe('ImageGallery', () => {
    let gallery;
    
    beforeEach(() => {
        gallery = new ImageGallery();
    });
    
    test('should initialize with first image', () => {
        expect(gallery.currentImageIndex).toBe(0);
    });
    
    test('should navigate to next image', () => {
        const initialIndex = gallery.currentImageIndex;
        gallery.nextImage();
        expect(gallery.currentImageIndex).toBe(initialIndex + 1);
    });
    
    test('should wrap around at end', () => {
        gallery.currentImageIndex = gallery.images.length - 1;
        gallery.nextImage();
        expect(gallery.currentImageIndex).toBe(0);
    });
});
```

## Troubleshooting

### Common Issues

**Images not loading**
- Check image URLs are correct
- Verify network connectivity
- Check browser console for errors
- Ensure CORS headers are set for external images

**Touch gestures not working**
- Ensure touch events are properly bound
- Check for conflicting touch handlers
- Test on actual mobile device
- Verify touch event listeners are passive

**Keyboard navigation not working**
- Check for focusable elements
- Verify event listeners are attached
- Test with different browsers
- Check for conflicting keyboard handlers

**Performance issues**
- Optimize image sizes
- Implement proper lazy loading
- Reduce animation complexity
- Profile JavaScript performance

### Debug Mode
Enable debug logging:
```javascript
// Add to script.js
const DEBUG = true;

function debugLog(message, data) {
    if (DEBUG) {
        console.log('Gallery Debug:', message, data);
    }
}
```

## Integration Examples

### React Integration
```jsx
import React, { useEffect, useRef } from 'react';

const ImageGalleryComponent = ({ images }) => {
    const galleryRef = useRef();
    
    useEffect(() => {
        const gallery = new ImageGallery();
        gallery.images = images;
        gallery.updateDisplay();
        galleryRef.current = gallery;
        
        return () => {
            // Cleanup if needed
        };
    }, [images]);
    
    return (
        <div className="gallery-container">
            {/* Gallery HTML structure */}
        </div>
    );
};
```

### Vue.js Integration
```vue
<template>
    <div class="gallery-container">
        <!-- Gallery HTML structure -->
    </div>
</template>

<script>
import ImageGallery from './ImageGallery.js';

export default {
    props: ['images'],
    mounted() {
        this.gallery = new ImageGallery();
        this.gallery.images = this.images;
        this.gallery.updateDisplay();
    },
    beforeDestroy() {
        // Cleanup
    }
};
</script>
```

### WordPress Integration
```php
// Add to functions.php
function enqueue_gallery_scripts() {
    wp_enqueue_style('gallery-style', get_template_directory_uri() . '/gallery/styles.css');
    wp_enqueue_script('gallery-script', get_template_directory_uri() . '/gallery/script.js', [], '1.0', true);
}
add_action('wp_enqueue_scripts', 'enqueue_gallery_scripts');
```

## Best Practices

### Performance
- **Optimize Images** - Use appropriate formats and sizes
- **Implement Lazy Loading** - Load only what's needed
- **Use Efficient Selectors** - Optimize CSS and JavaScript
- **Minimize HTTP Requests** - Combine and minify assets

### User Experience
- **Provide Feedback** - Loading states and notifications
- **Maintain State** - Remember user preferences
- **Smooth Transitions** - Use CSS transitions
- **Error Handling** - Graceful degradation

### Accessibility
- **Semantic HTML** - Use proper HTML elements
- **ARIA Labels** - Provide screen reader support
- **Keyboard Navigation** - Ensure full keyboard access
- **Color Contrast** - Meet WCAG guidelines

## License

MIT License - Feel free to use in personal and commercial projects.

---

**Built with modern web standards, accessibility in mind, and optimized for performance across all devices.**
