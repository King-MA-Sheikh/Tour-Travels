document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // Expedition Data (INR currency)
    const expeditions = [
        {
            id: 1,
            name: 'Everest Base Camp Trek',
            location: 'Nepal Himalayas',
            description: 'Trek to the foot of the world\'s highest peak. Experience Sherpa culture and breathtaking mountain vistas.',
            duration: '14 days',
            difficulty: 'Challenging',
            price: '₹85,990',
            category: 'mountain',
            image: 'https://images.pexels.com/photos/3156413/pexels-photo-3156413.jpeg?auto=compress&cs=tinysrgb&w=600'
        },
        {
            id: 2,
            name: 'Arctic Aurora Expedition',
            location: 'Tromsø, Norway',
            description: 'Chase the Northern Lights with expert guides. Stay in glass igloos and ride husky sleds.',
            duration: '8 days',
            difficulty: 'Moderate',
            price: '₹1,89,990',
            category: 'polar',
            image: 'https://images.pexels.com/photos/1933316/pexels-photo-1933316.jpeg?auto=compress&cs=tinysrgb&w=600'
        },
        {
            id: 3,
            name: 'Sahara Desert Crossing',
            location: 'Morocco',
            description: 'Camel trek across golden dunes, camp under starlit skies, and explore ancient kasbahs.',
            duration: '10 days',
            difficulty: 'Moderate',
            price: '₹1,25,990',
            category: 'desert',
            image: 'https://images.pexels.com/photos/258117/pexels-photo-258117.jpeg?auto=compress&cs=tinysrgb&w=600'
        },
        {
            id: 4,
            name: 'Amazon Rainforest Explorer',
            location: 'Brazil',
            description: 'Deep jungle expedition with indigenous guides. Spot rare wildlife and learn survival skills.',
            duration: '9 days',
            difficulty: 'Moderate',
            price: '₹1,45,990',
            category: 'jungle',
            image: 'https://images.pexels.com/photos/2520423/pexels-photo-2520423.jpeg?auto=compress&cs=tinysrgb&w=600'
        },
        {
            id: 5,
            name: 'Antarctic Peninsula Voyage',
            location: 'Antarctica',
            description: 'Cruise through icy fjords, witness penguin colonies, and kayak among icebergs.',
            duration: '12 days',
            difficulty: 'Challenging',
            price: '₹4,25,990',
            category: 'polar',
            image: 'https://images.pexels.com/photos/2053397/pexels-photo-2053397.jpeg?auto=compress&cs=tinysrgb&w=600'
        },
        {
            id: 6,
            name: 'Patagonian Ice Trek',
            location: 'Chile/Argentina',
            description: 'Hike through Torres del Paine and Perito Moreno Glacier. Ultimate adventure in the Andes.',
            duration: '11 days',
            difficulty: 'Challenging',
            price: '₹2,15,990',
            category: 'mountain',
            image: 'https://images.pexels.com/photos/1405624/pexels-photo-1405624.jpeg?auto=compress&cs=tinysrgb&w=600'
        },
        {
            id: 7,
            name: 'Wadi Rum Desert Odyssey',
            location: 'Jordan',
            description: 'Sleep under Martian landscapes, jeep safaris, and Bedouin hospitality.',
            duration: '6 days',
            difficulty: 'Easy',
            price: '₹98,990',
            category: 'desert',
            image: 'https://images.pexels.com/photos/1666021/pexels-photo-1666021.jpeg?auto=compress&cs=tinysrgb&w=600'
        },
        {
            id: 8,
            name: 'Borneo Jungle Trek',
            location: 'Malaysia/Indonesia',
            description: 'Orangutan encounters, river safaris, and canopy walks in ancient rainforests.',
            duration: '10 days',
            difficulty: 'Moderate',
            price: '₹1,35,990',
            category: 'jungle',
            image: 'https://images.pexels.com/photos/1615882/pexels-photo-1615882.jpeg?auto=compress&cs=tinysrgb&w=600'
        },
        {
            id: 9,
            name: 'Swiss Alps Summit',
            location: 'Switzerland',
            description: 'Guided ascents, via ferratas, and luxury mountain lodges with epic views.',
            duration: '7 days',
            difficulty: 'Moderate',
            price: '₹1,75,990',
            category: 'mountain',
            image: 'https://images.pexels.com/photos/3717126/pexels-photo-3717126.jpeg?auto=compress&cs=tinysrgb&w=600'
        }
    ];

    const expeditionsGrid = document.getElementById('expeditionsGrid');
    let currentFilter = 'all';

    // Function to render expedition cards
    function renderExpeditions(filter) {
        if (!expeditionsGrid) return;
        
        const filteredExps = filter === 'all' 
            ? expeditions 
            : expeditions.filter(exp => exp.category === filter);
        
        if (filteredExps.length === 0) {
            expeditionsGrid.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-compass"></i>
                    <h3>No expeditions found</h3>
                    <p>Try adjusting your filter to discover more adventures.</p>
                </div>
            `;
            return;
        }
        
        expeditionsGrid.innerHTML = filteredExps.map(exp => `
            <div class="expedition-card" data-id="${exp.id}" data-category="${exp.category}">
                <div class="expedition-image" style="background-image: url('${exp.image}');">
                    <div class="expedition-category">${exp.category}</div>
                </div>
                <div class="expedition-content">
                    <h3 class="expedition-title">${exp.name}</h3>
                    <div class="expedition-location">
                        <i class="fas fa-map-marker-alt"></i> ${exp.location}
                    </div>
                    <p class="expedition-description">${exp.description}</p>
                    <div class="expedition-meta">
                        <span><i class="fas fa-clock"></i> ${exp.duration}</span>
                        <span><i class="fas fa-chart-line"></i> ${exp.difficulty}</span>
                    </div>
                    <div class="expedition-footer">
                        <div class="expedition-price">${exp.price} <small>+5% GST</small></div>
                        <button class="expedition-btn" data-id="${exp.id}">View details</button>
                    </div>
                </div>
            </div>
        `).join('');
        
        // Add event listeners to new buttons
        document.querySelectorAll('.expedition-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = btn.getAttribute('data-id');
                const expedition = expeditions.find(exp => exp.id == id);
                if (expedition) {
                    alert(`✨ ${expedition.name}\n\nLocation: ${expedition.location}\nDuration: ${expedition.duration}\nPrice: ${expedition.price}\n\nContact our team to book this epic adventure!`);
                }
            });
        });
        
        // Add click event to cards
        document.querySelectorAll('.expedition-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = card.getAttribute('data-id');
                const expedition = expeditions.find(exp => exp.id == id);
                if (expedition) {
                    alert(`🏔️ ${expedition.name}\n\n${expedition.description}\n\nDuration: ${expedition.duration}\nDifficulty: ${expedition.difficulty}\nPrice: ${expedition.price}\n\nBook your spot today!`);
                }
            });
        });
    }

    // Initialize render
    renderExpeditions('all');

    // Filter functionality
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Get filter value
            const filter = btn.getAttribute('data-filter');
            currentFilter = filter;
            renderExpeditions(filter);
        });
    });

    // Featured expedition button
    const featuredBtn = document.getElementById('featuredBtn');
    if (featuredBtn) {
        featuredBtn.addEventListener('click', () => {
            alert('🌌 Midnight Aurora Quest\n\nJoin us for an unforgettable journey to witness the Northern Lights!\n\nPrice: ₹1,89,990 + GST\nDuration: 10 days\n\nReserve your spot with our team today.');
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

    // Smooth scroll for filter section
    const filterSection = document.querySelector('.filter-section');
    if (filterSection) {
        const filterContainer = filterSection.querySelector('.filter-container');
        // Just for visual enhancement
    }

    console.log('Expeditions page loaded — ' + expeditions.length + ' adventures ready');
});