document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = document.querySelectorAll('.gallery-item img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.close-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const captionBox = document.querySelector('.image-caption');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryContainer = document.querySelector('.gallery-container');

    let currentIndex = 0;
    
    // --- 1. Lightbox Functions ---

    // Array of all currently visible images (used for navigation)
    let currentGalleryImages = Array.from(galleryItems);

    /**
     * Opens the lightbox with the clicked image.
     * @param {Element} imgElement - The clicked image element.
     */
    function openLightbox(imgElement) {
        // Ensure the currentGalleryImages array is up-to-date (respecting filters)
        currentGalleryImages = Array.from(galleryContainer.querySelectorAll('.gallery-item:not([style*="display: none"]) img'));
        
        const src = imgElement.src;
        const alt = imgElement.alt;
        
        lightboxImg.src = src;
        captionBox.textContent = alt;

        // Find the index of the clicked image in the current visible array
        currentIndex = currentGalleryImages.findIndex(img => img === imgElement);
        
        lightbox.classList.add('active'); // CSS transition
    }

    /**
     * Changes the image in the lightbox.
     * @param {number} step - 1 for next, -1 for previous.
     */
    function changeImage(step) {
        currentIndex += step;

        // Loop navigation (go to start from end, or end from start)
        if (currentIndex < 0) {
            currentIndex = currentGalleryImages.length - 1;
        } else if (currentIndex >= currentGalleryImages.length) {
            currentIndex = 0;
        }

        const newImage = currentGalleryImages[currentIndex];
        
        // Update lightbox source and caption
        lightboxImg.src = newImage.src;
        captionBox.textContent = newImage.alt;
    }

    // Event listeners for opening the lightbox
    galleryItems.forEach((item) => {
        item.addEventListener('click', () => openLightbox(item));
    });

    // Event listeners for closing and navigation
    closeBtn.addEventListener('click', () => lightbox.classList.remove('active'));
    prevBtn.addEventListener('click', () => changeImage(-1));
    nextBtn.addEventListener('click', () => changeImage(1));

    // Close lightbox when clicking outside the image
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
        }
    });

    // Keyboard navigation (Escape, Left, Right arrows)
    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('active')) {
            if (e.key === 'Escape') {
                lightbox.classList.remove('active');
            } else if (e.key === 'ArrowLeft') {
                changeImage(-1);
            } else if (e.key === 'ArrowRight') {
                changeImage(1);
            }
        }
    });
    
    // --- 2. Filter Functions (Bonus) ---

    /**
     * Filters the gallery items based on category.
     * @param {string} filter - The data-filter value (e.g., 'nature', 'all').
     */
    function filterGallery(filter) {
        const items = document.querySelectorAll('.gallery-item');
        
        items.forEach(item => {
            const category = item.getAttribute('data-category');
            
            // The 'all' filter shows everything
            if (filter === 'all' || category === filter) {
                item.style.display = 'block'; // Show item
                // Use setTimeout to ensure a small delay before running the transition (optional)
                setTimeout(() => item.style.opacity = '1', 10);
            } else {
                item.style.opacity = '0'; // Start fade out
                // Hide item fully after a small delay to allow transition
                setTimeout(() => item.style.display = 'none', 500); 
            }
        });
        
        // Update active button state
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-filter') === filter) {
                btn.classList.add('active');
            }
        });
    }

    // Event listeners for filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const filterValue = e.target.getAttribute('data-filter');
            filterGallery(filterValue);
        });
    });
    
    // Initial load: set up all images to be visible and start the 'all' filter active
    filterGallery('all');
});


