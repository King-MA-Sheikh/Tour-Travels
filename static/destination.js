document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ========== 1. MINI GALLERY LOADER ==========
    const miniGallery = document.getElementById('miniGallery');
    if (miniGallery) {
        const galleryImages = [
            'https://images.pexels.com/photos/2435104/pexels-photo-2435104.jpeg?auto=compress&cs=tinysrgb&w=600',
            'https://images.pexels.com/photos/258117/pexels-photo-258117.jpeg?auto=compress&cs=tinysrgb&w=600',
            'https://images.pexels.com/photos/1405624/pexels-photo-1405624.jpeg?auto=compress&cs=tinysrgb&w=600'
        ];
        
        miniGallery.innerHTML = galleryImages.map(function(imgUrl) {
            return '<div style="background-image: url(\'' + imgUrl + '\'); background-size: cover; background-position: center;"></div>';
        }).join('');
        
        // Add click event to gallery images
        const galleryDivs = document.querySelectorAll('.mini-gallery-grid div');
        galleryDivs.forEach(function(div) {
            div.addEventListener('click', function() {
                alert('✨ Full gallery experience coming soon! Explore more stunning visuals.');
            });
        });
    }

    // ========== 2. FAQ TOGGLE ACCORDION ==========
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(function(item) {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', function() {
            // Close other open FAQs (optional - for better UX)
            faqItems.forEach(function(otherItem) {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            item.classList.toggle('active');
        });
    });

    // ========== 3. BOOKING LOGIC (INR Currency) ==========
    let guestCount = 2;
    const basePricePerPerson = 58990; // Discounted price in INR
    const guestSpan = document.getElementById('guestCount');
    const totalSpan = document.getElementById('totalAmount');
    const decBtn = document.getElementById('decGuest');
    const incBtn = document.getElementById('incGuest');
    
    function updateTotal() {
        let total = basePricePerPerson * guestCount;
        // Add 5% GST for realistic Indian pricing
        const gst = Math.round(total * 0.05);
        const finalTotal = total + gst;
        
        if (totalSpan) {
            totalSpan.innerText = '₹' + finalTotal.toLocaleString('en-IN');
        }
        if (guestSpan) {
            guestSpan.innerText = guestCount;
        }
    }
    
    if (decBtn && incBtn) {
        decBtn.addEventListener('click', function() {
            if (guestCount > 1) {
                guestCount--;
                updateTotal();
            }
        });
        
        incBtn.addEventListener('click', function() {
            if (guestCount < 12) {
                guestCount++;
                updateTotal();
            }
        });
        
        updateTotal(); // Initialize total display
    }
    
    // ========== 4. BOOK NOW BUTTON INTERACTION ==========
    const bookBtn = document.getElementById('bookNowBtn');
    if (bookBtn) {
        bookBtn.addEventListener('click', function() {
            const selectedDate = document.getElementById('departureSelect')?.value || 'selected date';
            const totalAmount = totalSpan ? totalSpan.innerText : '₹0';
            alert(
                '✨ Booking Initiated!\n\n' +
                'Destination: Himalayan Stargaze\n' +
                'Travelers: ' + guestCount + '\n' +
                'Departure: ' + selectedDate + '\n' +
                'Total: ' + totalAmount + '\n\n' +
                'Our team will contact you shortly to confirm your celestial journey.'
            );
        });
    }
    
    // ========== 5. SIMILAR DESTINATIONS LOADER ==========
    const similarGrid = document.getElementById('similarGrid');
    if (similarGrid) {
        const similars = [
            {
                name: 'Kerala Backwaters',
                price: '₹32,500',
                img: 'https://images.pexels.com/photos/2520423/pexels-photo-2520423.jpeg?auto=compress&cs=tinysrgb&w=600',
                location: 'Alleppey, India'
            },
            {
                name: 'Rajasthan Royals',
                price: '₹45,990',
                img: 'https://images.pexels.com/photos/258117/pexels-photo-258117.jpeg?auto=compress&cs=tinysrgb&w=600',
                location: 'Jaisalmer, India'
            },
            {
                name: 'Mystic Meghalaya',
                price: '₹38,500',
                img: 'https://images.pexels.com/photos/14817043/pexels-photo-14817043.jpeg?auto=compress&cs=tinysrgb&w=600',
                location: 'Shillong, India'
            }
        ];
        
        similarGrid.innerHTML = similars.map(function(s) {
            return (
                '<div class="similar-card" data-dest="' + s.name + '">' +
                    '<div class="similar-img" style="background-image: url(\'' + s.img + '\'); background-size: cover; background-position: center;"></div>' +
                    '<div class="similar-info">' +
                        '<h4>' + s.name + '</h4>' +
                        '<p><i class="fas fa-map-marker-alt"></i> ' + s.location + '</p>' +
                        '<div class="similar-price">' + s.price + ' <span style="font-size:0.7rem;">per person</span></div>' +
                    '</div>' +
                '</div>'
            );
        }).join('');
        
        // Add click event for similar destination cards
        const similarCards = document.querySelectorAll('.similar-card');
        similarCards.forEach(function(card) {
            card.addEventListener('click', function() {
                const destName = this.getAttribute('data-dest') || 'this destination';
                alert('🔭 Explore ' + destName + '! Check our packages for more details on dark sky adventures.');
            });
        });
    }
    
    // ========== 6. MOBILE MENU TOGGLE ==========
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
        
        // Reset mobile menu on window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth > 950 && navLinks.style.display === 'flex') {
                navLinks.removeAttribute('style');
            }
        });
    }
    
    // ========== 7. PARALLAX ORB EFFECT (Mouse Movement) ==========
    const orb = document.querySelector('.orb-bg');
    if (orb) {
        document.body.addEventListener('mousemove', function(e) {
            let x = (e.clientX / window.innerWidth) * 20;
            let y = (e.clientY / window.innerHeight) * 20;
            orb.style.transform = 'translate(' + (x * 0.3) + 'px, ' + (y * 0.2) + 'px) scale(1.05)';
        });
    }
    
    // ========== 8. CONSOLE LOG FOR DEVELOPMENT ==========
    console.log('Destination page loaded successfully — Himalayan Stargaze expedition ready');
});