document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // Gallery Data
    const galleryItems = [
        { id: 1, src: 'https://images.pexels.com/photos/3156413/pexels-photo-3156413.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Everest Sunrise', location: 'Nepal Himalayas', category: 'mountains' },
        { id: 2, src: 'https://images.pexels.com/photos/1933316/pexels-photo-1933316.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Aurora Dance', location: 'Tromsø, Norway', category: 'aurora' },
        { id: 3, src: 'https://images.pexels.com/photos/258117/pexels-photo-258117.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Desert Dunes', location: 'Sahara, Morocco', category: 'waterscapes' },
        { id: 4, src: 'https://images.pexels.com/photos/1666021/pexels-photo-1666021.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Taj Mahal Serenity', location: 'Agra, India', category: 'culture' },
        { id: 5, src: 'https://images.pexels.com/photos/2520423/pexels-photo-2520423.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Kerala Backwaters', location: 'Alleppey, India', category: 'waterscapes' },
        { id: 6, src: 'https://images.pexels.com/photos/2053397/pexels-photo-2053397.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Antarctic Explorer', location: 'Antarctica', category: 'mountains' },
        { id: 7, src: 'https://images.pexels.com/photos/1615882/pexels-photo-1615882.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Borneo Orangutan', location: 'Borneo', category: 'wildlife' },
        { id: 8, src: 'https://images.pexels.com/photos/3717126/pexels-photo-3717126.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Hawa Mahal', location: 'Jaipur, India', category: 'culture' },
        { id: 9, src: 'https://images.pexels.com/photos/1405624/pexels-photo-1405624.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Patagonia Peaks', location: 'Chile', category: 'mountains' },
        { id: 10, src: 'https://images.pexels.com/photos/4354710/pexels-photo-4354710.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Goa Beach Sunset', location: 'Goa, India', category: 'waterscapes' },
        { id: 11, src: 'https://images.pexels.com/photos/14817043/pexels-photo-14817043.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Meghalaya Living Root', location: 'Shillong, India', category: 'culture' },
        { id: 12, src: 'https://images.pexels.com/photos/2435104/pexels-photo-2435104.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Northern Lights Reflection', location: 'Iceland', category: 'aurora' },
        { id: 13, src: 'https://images.pexels.com/photos/3361624/pexels-photo-3361624.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Varanasi Ghats', location: 'Varanasi, India', category: 'culture' },
        { id: 14, src: 'https://images.pexels.com/photos/3156413/pexels-photo-3156413.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Mountain Trek', location: 'Himachal, India', category: 'mountains' },
        { id: 15, src: 'https://images.pexels.com/photos/1933316/pexels-photo-1933316.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Milky Way Over Mountains', location: 'Ladakh, India', category: 'aurora' },
        { id: 16, src: 'https://images.pexels.com/photos/258117/pexels-photo-258117.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Camel Safari', location: 'Rajasthan, India', category: 'culture' }
    ];

    const galleryMasonry = document.getElementById('galleryMasonry');
    let currentFilter = 'all';
    let currentGalleryItems = [...galleryItems];
    let lightboxImages = [];
    let currentLightboxIndex = 0;

    // Render Gallery Items
    function renderGallery(filter) {
        if (!galleryMasonry) return;
        
        const filtered = filter === 'all' 
            ? galleryItems 
            : galleryItems.filter(item => item.category === filter);
        
        lightboxImages = filtered;
        
        if (filtered.length === 0) {
            galleryMasonry.innerHTML = `
                <div class="no-results" style="text-align: center; padding: 4rem; grid-column: 1/-1;">
                    <i class="fas fa-images" style="font-size: 3rem; color: var(--text-muted);"></i>
                    <h3 style="margin-top: 1rem;">No images found</h3>
                    <p style="color: var(--text-muted);">Try a different category</p>
                </div>
            `;
            return;
        }
        
        galleryMasonry.innerHTML = filtered.map((item, index) => `
            <div class="gallery-item" data-id="${item.id}" data-index="${index}" data-category="${item.category}">
                <img src="${item.src}" alt="${item.title}" loading="lazy">
                <div class="gallery-overlay">
                    <h4>${item.title}</h4>
                    <p><i class="fas fa-map-marker-alt"></i> ${item.location}</p>
                </div>
            </div>
        `).join('');
        
        // Add click event to gallery items
        document.querySelectorAll('.gallery-item').forEach(item => {
            item.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                openLightbox(index);
            });
        });
    }

    // Lightbox Functions
    function openLightbox(index) {
        currentLightboxIndex = index;
        const lightbox = document.getElementById('lightbox');
        const lightboxImage = document.getElementById('lightboxImage');
        const lightboxCaption = document.getElementById('lightboxCaption');
        
        if (lightbox && lightboxImage && lightboxCaption) {
            const item = lightboxImages[index];
            lightboxImage.src = item.src;
            lightboxCaption.innerHTML = `<strong>${item.title}</strong><br><i class="fas fa-map-marker-alt"></i> ${item.location}`;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    
    function closeLightbox() {
        const lightbox = document.getElementById('lightbox');
        if (lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    function nextImage() {
        if (currentLightboxIndex < lightboxImages.length - 1) {
            currentLightboxIndex++;
            const item = lightboxImages[currentLightboxIndex];
            const lightboxImage = document.getElementById('lightboxImage');
            const lightboxCaption = document.getElementById('lightboxCaption');
            if (lightboxImage && lightboxCaption) {
                lightboxImage.src = item.src;
                lightboxCaption.innerHTML = `<strong>${item.title}</strong><br><i class="fas fa-map-marker-alt"></i> ${item.location}`;
            }
        }
    }
    
    function prevImage() {
        if (currentLightboxIndex > 0) {
            currentLightboxIndex--;
            const item = lightboxImages[currentLightboxIndex];
            const lightboxImage = document.getElementById('lightboxImage');
            const lightboxCaption = document.getElementById('lightboxCaption');
            if (lightboxImage && lightboxCaption) {
                lightboxImage.src = item.src;
                lightboxCaption.innerHTML = `<strong>${item.title}</strong><br><i class="fas fa-map-marker-alt"></i> ${item.location}`;
            }
        }
    }
    
    // Initialize render
    renderGallery('all');
    
    // Filter functionality
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            currentFilter = filter;
            renderGallery(filter);
        });
    });
    
    // Lightbox event listeners
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const lightbox = document.getElementById('lightbox');
    
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', prevImage);
    if (lightboxNext) lightboxNext.addEventListener('click', nextImage);
    
    if (lightbox) {
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) closeLightbox();
        });
    }
    
    // Keyboard navigation for lightbox
    document.addEventListener('keydown', function(e) {
        if (lightbox && lightbox.classList.contains('active')) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') nextImage();
            if (e.key === 'ArrowLeft') prevImage();
        }
    });
    
    // Counter animation for stats
    function animateCounters() {
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            let current = 0;
            const increment = target / 50;
            const update = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = Math.floor(current);
                    requestAnimationFrame(update);
                } else {
                    counter.innerText = target;
                }
            };
            update();
        });
    }
    
    // Intersection Observer for counters
    const statsSection = document.querySelector('.social-stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.disconnect();
                }
            });
        }, { threshold: 0.3 });
        observer.observe(statsSection);
    }
    
    // Video Modal
    const videoThumbnail = document.getElementById('videoThumbnail');
    const videoModal = document.getElementById('videoModal');
    const videoClose = document.getElementById('videoClose');
    const youtubeFrame = document.getElementById('youtubeFrame');
    
    if (videoThumbnail && videoModal) {
        videoThumbnail.addEventListener('click', () => {
            videoModal.classList.add('active');
            if (youtubeFrame) {
                youtubeFrame.src = 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1';
            }
            document.body.style.overflow = 'hidden';
        });
    }
    
    if (videoClose && videoModal) {
        videoClose.addEventListener('click', () => {
            videoModal.classList.remove('active');
            if (youtubeFrame) {
                youtubeFrame.src = 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0';
            }
            document.body.style.overflow = '';
        });
    }
    
    if (videoModal) {
        videoModal.addEventListener('click', function(e) {
            if (e.target === videoModal) {
                videoModal.classList.remove('active');
                if (youtubeFrame) {
                    youtubeFrame.src = 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0';
                }
                document.body.style.overflow = '';
            }
        });
    }
    
    // Share button
    const shareBtn = document.getElementById('shareBtn');
    if (shareBtn) {
        shareBtn.addEventListener('click', () => {
            alert('📸 Share your travel moments!\nTag @nebula.voyage or use #NebulaChronicles\nYour story could be featured in our gallery!');
        });
    }
    
    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = '';
                navLinks.style.removeProperty('flex-direction');
                navLinks.style.removeProperty('position');
                navLinks.style.removeProperty('top');
                navLinks.style.removeProperty('left');
                navLinks.style.removeProperty('width');
                navLinks.style.removeProperty('background');
                navLinks.style.removeProperty('backdropFilter');
                navLinks.style.removeProperty('padding');
                navLinks.style.removeProperty('gap');
                navLinks.style.removeProperty('zIndex');
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = '#0a0c12cc';
                navLinks.style.backdropFilter = 'blur(20px)';
                navLinks.style.padding = '1.5rem';
                navLinks.style.gap = '1.2rem';
                navLinks.style.zIndex = '99';
            }
        });
        
        window.addEventListener('resize', function() {
            if (window.innerWidth > 950 && navLinks.style.display === 'flex') {
                navLinks.removeAttribute('style');
            }
        });
    }
    
    // Parallax orb effect
    const orb = document.querySelector('.orb-bg');
    if (orb) {
        document.body.addEventListener('mousemove', function(e) {
            let x = (e.clientX / window.innerWidth) * 20;
            let y = (e.clientY / window.innerHeight) * 20;
            orb.style.transform = 'translate(' + (x * 0.3) + 'px, ' + (y * 0.2) + 'px) scale(1.05)';
        });
    }
    
    console.log('Gallery page loaded — ' + galleryItems.length + ' stunning moments captured');
});