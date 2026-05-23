document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    function loadDestinationsWithINR() {
        const destGrid = document.getElementById('destinationsGrid');
        if (!destGrid) return;
        if (destGrid.children.length === 0 && typeof window.loadDestinationsINR === 'function') {
            window.loadDestinationsINR();
        } else if (destGrid.children.length === 0) {
            const destinations = [
                { name: 'Himalayan Stargaze', location: 'Ladakh, India', price: '₹58,990', image: 'https://images.pexels.com/photos/3156413/pexels-photo-3156413.jpeg?auto=compress&cs=tinysrgb&w=600', icon: 'fa-mountain', badge: 'dark sky reserve' },
                { name: 'Kerala Backwaters', location: 'Alleppey, India', price: '₹32,500', image: 'https://images.pexels.com/photos/2520423/pexels-photo-2520423.jpeg?auto=compress&cs=tinysrgb&w=600', icon: 'fa-water', badge: 'tranquil escape' },
                { name: 'Rajasthan Royals', location: 'Jaisalmer, India', price: '₹45,990', image: 'https://images.pexels.com/photos/258117/pexels-photo-258117.jpeg?auto=compress&cs=tinysrgb&w=600', icon: 'fa-sand-castle', badge: 'desert saga' }
            ];
            destGrid.innerHTML = destinations.map(d => `
                <div class="dest-card">
                    <div class="card-img" style="background-image: url('${d.image}'); background-size: cover; background-position: center;"></div>
                    <div class="card-badge">${d.badge}</div>
                    <div class="card-content">
                        <div class="card-loc"><i class="fas ${d.icon}"></i> ${d.location}</div>
                        <h4>${d.name}</h4>
                        <div class="card-footer"><span class="price">${d.price}</span><button class="card-btn">details <i class="fas fa-chevron-right"></i></button></div>
                    </div>
                </div>
            `).join('');
        }
    }

    function loadGalleryImages() {
        const galleryGrid = document.getElementById('galleryGrid');
        if (!galleryGrid) return;
        if (galleryGrid.children.length === 0) {
            const galleryItems = [
                { url: 'https://images.pexels.com/photos/62348/pexels-photo-62348.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Taj Mahal at Dusk', location: 'Agra' },
                { url: 'https://images.pexels.com/photos/3361624/pexels-photo-3361624.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Varanasi Ghats', location: 'Varanasi' },
                { url: 'https://images.pexels.com/photos/3717126/pexels-photo-3717126.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Hawa Mahal', location: 'Jaipur' },
                { url: 'https://images.pexels.com/photos/1615882/pexels-photo-1615882.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Kerala Houseboat', location: 'Kerala' },
                { url: 'https://images.pexels.com/photos/1405624/pexels-photo-1405624.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Himalayan Peaks', location: 'Himachal' },
                { url: 'https://images.pexels.com/photos/4354710/pexels-photo-4354710.jpeg?auto=compress&cs=tinysrgb&w=800', title: 'Goa Beaches', location: 'Goa' }
            ];
            galleryGrid.innerHTML = galleryItems.map(item => `
                <div class="gallery-item">
                    <div class="gallery-image" style="background-image: url('${item.url}');"></div>
                    <div class="gallery-overlay"><div class="gallery-info"><h4>${item.title}</h4><p><i class="fas fa-map-marker-alt"></i> ${item.location}</p><button class="gallery-btn">explore <i class="fas fa-arrow-right"></i></button></div></div>
                </div>
            `).join('');
        }
    }

    function animateCounters() {
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            let current = 0;
            const increment = target / 45;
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

    loadDestinationsWithINR();
    loadGalleryImages();
    animateCounters();

    // mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = '';
                navLinks.style.removeProperty('flex-direction');
                navLinks.style.removeProperty('position');
                navLinks.style.removeProperty('top');
                navLinks.style.removeProperty('width');
                navLinks.style.removeProperty('background');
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
            }
        });
        window.addEventListener('resize', () => {
            if (window.innerWidth > 950 && navLinks.style.display === 'flex') navLinks.removeAttribute('style');
        });
    }

    const exploreBtn = document.getElementById('exploreBtn');
    if (exploreBtn) exploreBtn.addEventListener('click', () => alert('🌌 Begin your celestial journey! Explore incredible India with us.'));
    const watchBtn = document.getElementById('watchBtn');
    if (watchBtn) watchBtn.addEventListener('click', () => alert('🎬 Trailer: "Beyond the Dark Horizon" — coming 2025.'));
    const ctaButton = document.querySelector('.btn-cta');
    if (ctaButton) ctaButton.addEventListener('click', () => alert('✨ Limited spots for Midnight Aurora Expedition! Check your inbox.'));

    document.body.addEventListener('mousemove', (e) => {
        const orb = document.querySelector('.orb-bg');
        if (orb) {
            let x = (e.clientX / window.innerWidth) * 20;
            let y = (e.clientY / window.innerHeight) * 20;
            orb.style.transform = `translate(${x * 0.3}px, ${y * 0.2}px) scale(1.05)`;
        }
    });

    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('card-btn') || e.target.closest('.card-btn')) {
            alert('🔮 Journey details: reach out to our travel architects.');
        }
        if (e.target.classList.contains('gallery-btn') || e.target.closest('.gallery-btn')) {
            alert('📸 Explore this wonder with our exclusive photography tours!');
        }
    });
});