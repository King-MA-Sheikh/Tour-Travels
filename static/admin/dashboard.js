let bookingTrendChart = null;
let popularToursChart = null;

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
    loadDashboardData();
    setupEventListeners();
    setupMobileMenu();
});

// Setup event listeners
function setupEventListeners() {
    // Tab switching
    document.querySelectorAll('.nav-item[data-tab]').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const tab = item.getAttribute('data-tab');
            switchTab(tab);
        });
    });
    
    // Booking search and filter
    const bookingSearch = document.getElementById('bookingSearch');
    if (bookingSearch) {
        bookingSearch.addEventListener('input', debounce(loadAllBookings, 500));
    }
    
    const bookingStatusFilter = document.getElementById('bookingStatusFilter');
    if (bookingStatusFilter) {
        bookingStatusFilter.addEventListener('change', loadAllBookings);
    }
    
    const customerSearch = document.getElementById('customerSearch');
    if (customerSearch) {
        customerSearch.addEventListener('input', debounce(loadCustomers, 500));
    }
    
    const trendPeriod = document.getElementById('trendPeriod');
    if (trendPeriod) {
        trendPeriod.addEventListener('change', loadBookingTrend);
    }
    
    // Settings forms
    const discountForm = document.getElementById('discountSettingsForm');
    if (discountForm) {
        discountForm.addEventListener('submit', saveDiscountSettings);
    }
    
    const contactForm = document.getElementById('contactSettingsForm');
    if (contactForm) {
        contactForm.addEventListener('submit', saveContactSettings);
    }
    
    // Tour form
    const tourForm = document.getElementById('tourForm');
    if (tourForm) {
        tourForm.addEventListener('submit', saveTour);
    }
    
    // Accommodation form
    const accommodationForm = document.getElementById('accommodationForm');
    if (accommodationForm) {
        accommodationForm.addEventListener('submit', saveAccommodation);
    }
    
    // Meal plan form
    const mealPlanForm = document.getElementById('mealPlanForm');
    if (mealPlanForm) {
        mealPlanForm.addEventListener('submit', saveMealPlan);
    }
}

// Setup mobile menu
function setupMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const sidebar = document.querySelector('.sidebar');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('mobile-open');
        });
    }
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Switch tab
function switchTab(tabName) {
    // Update nav items
    document.querySelectorAll('.nav-item[data-tab]').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-tab') === tabName) {
            item.classList.add('active');
        }
    });
    
    // Update tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    const activeTab = document.getElementById(`${tabName}Tab`);
    if (activeTab) {
        activeTab.classList.add('active');
    }
    
    // Update page title
    const pageTitle = document.getElementById('pageTitle');
    const tabNames = {
        'dashboard': 'Dashboard Overview',
        'bookings': 'Manage Bookings',
        'tours': 'Manage Tours',
        'accommodations': 'Manage Accommodations',
        'mealplans': 'Manage Meal Plans',
        'customers': 'Customer Management',
        'settings': 'System Settings'
    };
    
    if (pageTitle) {
        pageTitle.textContent = tabNames[tabName] || 'Dashboard';
    }
    
    // Load data for selected tab
    if (tabName === 'bookings') {
        loadAllBookings();
    } else if (tabName === 'tours') {
        loadTours();
    } else if (tabName === 'accommodations') {
        loadAccommodations();
    } else if (tabName === 'mealplans') {
        loadMealPlans();
    } else if (tabName === 'customers') {
        loadCustomers();
    }
}

// Load dashboard data
async function loadDashboardData() {
    try {
        const response = await fetch('/api/dashboard-stats/');
        const result = await response.json();
        
        if (result.success) {
            // Update stats
            document.getElementById('totalBookings').textContent = result.stats.total_bookings || 0;
            document.getElementById('totalRevenue').textContent = formatCurrency(result.stats.total_revenue);
            document.getElementById('totalTours').textContent = result.stats.total_tours || 0;
            document.getElementById('totalCustomers').textContent = result.stats.total_customers || 0;
            document.getElementById('pendingBookingsBadge').textContent = result.stats.pending_count || 0;
            
            // Load charts
            loadBookingTrend();
            loadPopularTours();
            loadRecentBookings();
        }
    } catch (error) {
        console.error('Error loading dashboard data:', error);
        showToast('Failed to load dashboard data', 'error');
    }
}

// Load booking trend chart
async function loadBookingTrend() {
    const period = document.getElementById('trendPeriod')?.value || 7;
    
    try {
        const response = await fetch(`/api/booking-trend/?days=${period}`);
        const result = await response.json();
        
        if (result.success && result.data) {
            const ctx = document.getElementById('bookingTrendChart')?.getContext('2d');
            if (!ctx) return;
            
            if (bookingTrendChart) {
                bookingTrendChart.destroy();
            }
            
            bookingTrendChart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: result.data.labels,
                    datasets: [{
                        label: 'Bookings',
                        data: result.data.values,
                        borderColor: '#5f7ef2',
                        backgroundColor: 'rgba(95, 126, 242, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: {
                            labels: { color: '#b9c2d9' }
                        }
                    },
                    scales: {
                        y: {
                            grid: { color: 'rgba(255, 255, 255, 0.05)' },
                            ticks: { color: '#b9c2d9' }
                        },
                        x: {
                            grid: { color: 'rgba(255, 255, 255, 0.05)' },
                            ticks: { color: '#b9c2d9' }
                        }
                    }
                }
            });
        }
    } catch (error) {
        console.error('Error loading booking trend:', error);
    }
}

// Load popular tours chart
async function loadPopularTours() {
    try {
        const response = await fetch('/api/popular-tours/');
        const result = await response.json();
        
        if (result.success && result.data) {
            const ctx = document.getElementById('popularToursChart')?.getContext('2d');
            if (!ctx) return;
            
            if (popularToursChart) {
                popularToursChart.destroy();
            }
            
            popularToursChart = new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: result.data.labels,
                    datasets: [{
                        data: result.data.values,
                        backgroundColor: ['#5f7ef2', '#a45ee5', '#10b981', '#f59e0b', '#ef4444'],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: { color: '#b9c2d9' }
                        }
                    }
                }
            });
        }
    } catch (error) {
        console.error('Error loading popular tours:', error);
    }
}

// Load recent bookings
async function loadRecentBookings() {
    try {
        const response = await fetch('/api/recent-bookings/');
        const result = await response.json();
        
        const tbody = document.getElementById('recentBookingsBody');
        if (!tbody) return;
        
        if (result.success && result.bookings && result.bookings.length > 0) {
            tbody.innerHTML = result.bookings.map(booking => `
                <tr>
                    <td><strong>${escapeHtml(booking.booking_id)}</strong></td>
                    <td>${escapeHtml(booking.customer_name)}</td>
                    <td>${escapeHtml(booking.trip_name)}</td>
                    <td>${booking.travel_date}</td>
                    <td>${formatCurrency(booking.total_amount)}</td>
                    <td><span class="status-badge status-${booking.booking_status}">${booking.booking_status}</span></td>
                </tr>
            `).join('');
        } else {
            tbody.innerHTML = '<tr><td colspan="6" class="loading-cell">No recent bookings</td></tr>';
        }
    } catch (error) {
        console.error('Error loading recent bookings:', error);
    }
}

// Load all bookings
async function loadAllBookings() {
    try {
        const search = document.getElementById('bookingSearch')?.value || '';
        const status = document.getElementById('bookingStatusFilter')?.value || 'all';
        
        const response = await fetch(`/api/get-all-bookings/?search=${encodeURIComponent(search)}&status=${status}`);
        const result = await response.json();
        
        const tbody = document.getElementById('bookingsTableBody');
        if (!tbody) return;
        
        if (result.success && result.bookings && result.bookings.length > 0) {
            tbody.innerHTML = result.bookings.map(booking => `
                <tr>
                    <td><strong>${escapeHtml(booking.booking_id)}</strong></td>
                    <td>
                        <div><strong>${escapeHtml(booking.customer_name)}</strong></div>
                        <div style="font-size: 0.7rem; color: var(--text-muted);">${escapeHtml(booking.email)}</div>
                    </td>
                    <td>${escapeHtml(booking.trip_name)}</td>
                    <td>${booking.travel_date}</td>
                    <td><strong>${formatCurrency(booking.total_amount)}</strong></td>
                    <td>
                        <select class="status-select" onchange="updateBookingStatus('${booking.booking_id}', this.value)">
                            <option value="confirmed" ${booking.booking_status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
                            <option value="pending" ${booking.booking_status === 'pending' ? 'selected' : ''}>Pending</option>
                            <option value="cancelled" ${booking.booking_status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                            <option value="completed" ${booking.booking_status === 'completed' ? 'selected' : ''}>Completed</option>
                        </select>
                    </td>
                    <td><span class="status-badge status-${booking.payment_status}">${booking.payment_status}</span></td>
                    <td>
                        <div class="action-buttons">
                            <button class="action-btn action-view" onclick="viewBookingDetails('${booking.booking_id}')" title="View">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="action-btn action-edit" onclick="editBookingDetails('${booking.booking_id}')" title="Edit">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="action-btn action-delete" onclick="cancelBooking('${booking.booking_id}')" title="Cancel">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');
        } else {
            tbody.innerHTML = '<tr><td colspan="8" class="loading-cell">No bookings found</td></tr>';
        }
    } catch (error) {
        console.error('Error loading bookings:', error);
        showToast('Failed to load bookings', 'error');
    }
}

// Update booking status
async function updateBookingStatus(bookingId, newStatus) {
    try {
        const response = await fetch(`/api/update-booking/${bookingId}/`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': getCSRFToken()
            },
            body: JSON.stringify({ booking_status: newStatus })
        });
        
        const result = await response.json();
        
        if (result.success) {
            showToast(`Booking status updated to ${newStatus}`, 'success');
            loadAllBookings();
            loadDashboardData();
        } else {
            showToast(result.error || 'Failed to update status', 'error');
        }
    } catch (error) {
        console.error('Error updating status:', error);
        showToast('Failed to update status', 'error');
    }
}

// View booking details
async function viewBookingDetails(bookingId) {
    try {
        const response = await fetch(`/api/get-booking/${bookingId}/`);
        const result = await response.json();
        
        if (result.success) {
            showBookingDetailsModal(result.data);
        } else {
            showToast(result.error || 'Failed to load booking details', 'error');
        }
    } catch (error) {
        console.error('Error fetching booking details:', error);
        showToast('Failed to load booking details', 'error');
    }
}

// Show booking details modal
function showBookingDetailsModal(booking) {
    const content = document.getElementById('viewBookingContent');
    if (!content) return;
    
    content.innerHTML = `
        <div class="detail-section">
            <h3><i class="fas fa-user"></i> Customer Information</h3>
            <div class="detail-grid">
                <div class="detail-item"><span class="detail-label">Name</span><span class="detail-value">${escapeHtml(booking.customer_name)}</span></div>
                <div class="detail-item"><span class="detail-label">Email</span><span class="detail-value">${escapeHtml(booking.email)}</span></div>
                <div class="detail-item"><span class="detail-label">Phone</span><span class="detail-value">${escapeHtml(booking.phone)}</span></div>
                <div class="detail-item"><span class="detail-label">DOB</span><span class="detail-value">${booking.date_of_birth || 'N/A'}</span></div>
                <div class="detail-item full-width"><span class="detail-label">Address</span><span class="detail-value">${escapeHtml(booking.address)}</span></div>
            </div>
        </div>
        <div class="detail-section">
            <h3><i class="fas fa-plane"></i> Trip Details</h3>
            <div class="detail-grid">
                <div class="detail-item"><span class="detail-label">Tour</span><span class="detail-value">${escapeHtml(booking.trip_name)}</span></div>
                <div class="detail-item"><span class="detail-label">Location</span><span class="detail-value">${escapeHtml(booking.trip_location)}</span></div>
                <div class="detail-item"><span class="detail-label">Travel Date</span><span class="detail-value">${booking.travel_date}</span></div>
                <div class="detail-item"><span class="detail-label">Booking Date</span><span class="detail-value">${booking.booking_date}</span></div>
            </div>
        </div>
        <div class="detail-section">
            <h3><i class="fas fa-users"></i> Travelers</h3>
            <div class="detail-grid">
                <div class="detail-item"><span class="detail-label">Adults</span><span class="detail-value">${booking.adults}</span></div>
                <div class="detail-item"><span class="detail-label">Children</span><span class="detail-value">${booking.children}</span></div>
                <div class="detail-item"><span class="detail-label">Infants</span><span class="detail-value">${booking.infants}</span></div>
                <div class="detail-item"><span class="detail-label">Accommodation</span><span class="detail-value">${escapeHtml(booking.accommodation)}</span></div>
                <div class="detail-item"><span class="detail-label">Meal Plan</span><span class="detail-value">${escapeHtml(booking.meal_plan)}</span></div>
            </div>
        </div>
        <div class="detail-section">
            <h3><i class="fas fa-credit-card"></i> Payment</h3>
            <div class="detail-grid">
                <div class="detail-item"><span class="detail-label">Base Price</span><span class="detail-value">${formatCurrency(booking.base_price)}</span></div>
                <div class="detail-item"><span class="detail-label">Accommodation</span><span class="detail-value">${formatCurrency(booking.accommodation_price)}</span></div>
                <div class="detail-item"><span class="detail-label">Meal Plan</span><span class="detail-value">${formatCurrency(booking.meal_price)}</span></div>
                <div class="detail-item"><span class="detail-label"><strong>Total</strong></span><span class="detail-value"><strong>${formatCurrency(booking.total_amount)}</strong></span></div>
            </div>
        </div>
    `;
    
    const modal = document.getElementById('viewBookingModal');
    if (modal) modal.style.display = 'flex';
}

// Edit booking details
async function editBookingDetails(bookingId) {
    try {
        const response = await fetch(`/api/get-booking/${bookingId}/`);
        const result = await response.json();
        
        if (result.success) {
            showEditBookingModal(result.data);
        } else {
            showToast(result.error || 'Failed to load booking details', 'error');
        }
    } catch (error) {
        console.error('Error fetching booking:', error);
        showToast('Failed to load booking details', 'error');
    }
}

// Show edit booking modal
function showEditBookingModal(booking) {
    const content = document.getElementById('viewBookingContent');
    if (!content) return;
    
    content.innerHTML = `
        <form id="editBookingForm" onsubmit="saveEditedBooking('${booking.booking_id}', event)">
            <div class="form-group">
                <label>Customer Name</label>
                <input type="text" name="customer_name" value="${escapeHtml(booking.customer_name)}" required>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" name="email" value="${escapeHtml(booking.email)}" required>
                </div>
                <div class="form-group">
                    <label>Phone</label>
                    <input type="tel" name="phone" value="${escapeHtml(booking.phone)}" required>
                </div>
            </div>
            <div class="form-group">
                <label>Address</label>
                <textarea name="address" rows="2">${escapeHtml(booking.address)}</textarea>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Booking Status</label>
                    <select name="booking_status">
                        <option value="confirmed" ${booking.booking_status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
                        <option value="pending" ${booking.booking_status === 'pending' ? 'selected' : ''}>Pending</option>
                        <option value="cancelled" ${booking.booking_status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                        <option value="completed" ${booking.booking_status === 'completed' ? 'selected' : ''}>Completed</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Payment Status</label>
                    <select name="payment_status">
                        <option value="completed" ${booking.payment_status === 'completed' ? 'selected' : ''}>Completed</option>
                        <option value="pending" ${booking.payment_status === 'pending' ? 'selected' : ''}>Pending</option>
                        <option value="failed" ${booking.payment_status === 'failed' ? 'selected' : ''}>Failed</option>
                    </select>
                </div>
            </div>
            <div class="form-actions">
                <button type="submit" class="btn-save">Save Changes</button>
                <button type="button" class="btn-cancel" onclick="closeViewBookingModal()">Cancel</button>
            </div>
        </form>
    `;
}

// Save edited booking
async function saveEditedBooking(bookingId, event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    
    try {
        const response = await fetch(`/api/update-booking/${bookingId}/`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': getCSRFToken()
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showToast('Booking updated successfully', 'success');
            closeViewBookingModal();
            loadAllBookings();
            loadDashboardData();
        } else {
            showToast(result.error || 'Failed to update', 'error');
        }
    } catch (error) {
        console.error('Error updating booking:', error);
        showToast('Failed to update booking', 'error');
    }
}

// Cancel booking
async function cancelBooking(bookingId) {
    if (confirm('Are you sure you want to cancel this booking?')) {
        try {
            const response = await fetch(`/api/delete-booking/${bookingId}/`, {
                method: 'DELETE',
                headers: { 'X-CSRFToken': getCSRFToken() }
            });
            
            const result = await response.json();
            
            if (result.success) {
                showToast('Booking cancelled successfully', 'success');
                loadAllBookings();
                loadDashboardData();
            } else {
                showToast(result.error || 'Failed to cancel', 'error');
            }
        } catch (error) {
            console.error('Error cancelling booking:', error);
            showToast('Failed to cancel booking', 'error');
        }
    }
}

// Load tours
async function loadTours() {
    try {
        const response = await fetch('/api/tours/');
        const result = await response.json();
        
        const grid = document.getElementById('toursGrid');
        if (!grid) return;
        
        if (result.success && result.tours && result.tours.length > 0) {
            grid.innerHTML = result.tours.map(tour => `
                <div class="tour-card">
                    <div class="tour-image" style="background-image: url('${tour.image_url || 'https://images.pexels.com/photos/3156413/pexels-photo-3156413.jpeg?auto=compress&cs=tinysrgb&w=600'}');">
                        <div class="tour-status ${tour.is_active ? 'active' : 'inactive'}">
                            ${tour.is_active ? 'Active' : 'Inactive'}
                        </div>
                    </div>
                    <div class="tour-info">
                        <h3>${escapeHtml(tour.name)}</h3>
                        <div class="tour-location"><i class="fas fa-map-marker-alt"></i> ${escapeHtml(tour.location)}</div>
                        <div class="tour-details">
                            <span><i class="fas fa-clock"></i> ${tour.duration}</span>
                            <span><i class="fas fa-tag"></i> ${formatCurrency(tour.price)}</span>
                        </div>
                        <p style="font-size: 0.8rem; color: var(--text-muted);">${escapeHtml(tour.description?.substring(0, 100))}...</p>
                        <div class="tour-actions">
                            <button class="action-btn action-edit" onclick="editTour(${tour.id})"><i class="fas fa-edit"></i> Edit</button>
                            <button class="action-btn action-delete" onclick="deleteTour(${tour.id})"><i class="fas fa-trash"></i> Delete</button>
                        </div>
                    </div>
                </div>
            `).join('');
        } else {
            grid.innerHTML = '<div class="loading-cell">No tours found. Click "Add New Tour" to create one.</div>';
        }
    } catch (error) {
        console.error('Error loading tours:', error);
        showToast('Failed to load tours', 'error');
    }
}

// Open tour modal
function openTourModal(tour = null) {
    const modal = document.getElementById('tourModal');
    const title = document.getElementById('tourModalTitle');
    const form = document.getElementById('tourForm');
    
    if (tour) {
        title.textContent = 'Edit Tour';
        document.getElementById('tourId').value = tour.id;
        document.getElementById('tourTripId').value = tour.trip_id;
        document.getElementById('tourName').value = tour.name;
        document.getElementById('tourLocation').value = tour.location;
        document.getElementById('tourPrice').value = tour.price;
        document.getElementById('tourDuration').value = tour.duration;
        document.getElementById('tourImageUrl').value = tour.image_url || '';
        document.getElementById('tourDescription').value = tour.description || '';
        document.getElementById('tourIsActive').checked = tour.is_active;
    } else {
        title.textContent = 'Add New Tour';
        form.reset();
        document.getElementById('tourId').value = '';
        document.getElementById('tourIsActive').checked = true;
    }
    
    modal.style.display = 'flex';
}

// Edit tour
async function editTour(tourId) {
    try {
        const response = await fetch(`/api/tours/${tourId}/`);
        const result = await response.json();
        
        if (result.success) {
            openTourModal(result.tour);
        } else {
            showToast('Failed to load tour details', 'error');
        }
    } catch (error) {
        console.error('Error loading tour:', error);
        showToast('Failed to load tour details', 'error');
    }
}

// Save tour
async function saveTour(event) {
    event.preventDefault();
    
    const tourData = {
        id: document.getElementById('tourId').value,
        trip_id: document.getElementById('tourTripId').value,
        name: document.getElementById('tourName').value,
        location: document.getElementById('tourLocation').value,
        price: parseFloat(document.getElementById('tourPrice').value),
        duration: document.getElementById('tourDuration').value,
        image_url: document.getElementById('tourImageUrl').value,
        description: document.getElementById('tourDescription').value,
        is_active: document.getElementById('tourIsActive').checked
    };
    
    const method = tourData.id ? 'PUT' : 'POST';
    const url = tourData.id ? `/api/tours/${tourData.id}/` : '/api/tours/';
    
    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': getCSRFToken()
            },
            body: JSON.stringify(tourData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showToast(`Tour ${tourData.id ? 'updated' : 'created'} successfully`, 'success');
            closeTourModal();
            loadTours();
            loadDashboardData();
        } else {
            showToast(result.error || 'Failed to save tour', 'error');
        }
    } catch (error) {
        console.error('Error saving tour:', error);
        showToast('Failed to save tour', 'error');
    }
}

// Delete tour
async function deleteTour(tourId) {
    if (confirm('Are you sure you want to delete this tour? This will also affect bookings.')) {
        try {
            const response = await fetch(`/api/tours/${tourId}/`, {
                method: 'DELETE',
                headers: { 'X-CSRFToken': getCSRFToken() }
            });
            
            const result = await response.json();
            
            if (result.success) {
                showToast('Tour deleted successfully', 'success');
                loadTours();
                loadDashboardData();
            } else {
                showToast(result.error || 'Failed to delete tour', 'error');
            }
        } catch (error) {
            console.error('Error deleting tour:', error);
            showToast('Failed to delete tour', 'error');
        }
    }
}

// Load accommodations
async function loadAccommodations() {
    try {
        const response = await fetch('/api/accommodations/');
        const result = await response.json();
        
        const tbody = document.getElementById('accommodationsTableBody');
        if (!tbody) return;
        
        if (result.success && result.accommodations && result.accommodations.length > 0) {
            tbody.innerHTML = result.accommodations.map(acc => `
                <tr>
                    <td>${escapeHtml(acc.accommodation_type)}</td>
                    <td>${escapeHtml(acc.name)}</td>
                    <td>${formatCurrency(acc.price)}</td>
                    <td>${escapeHtml(acc.description?.substring(0, 50)) || '-'}</td>
                    <td>
                        <div class="action-buttons">
                            <button class="action-btn action-edit" onclick="editAccommodation(${acc.id})"><i class="fas fa-edit"></i></button>
                            <button class="action-btn action-delete" onclick="deleteAccommodation(${acc.id})"><i class="fas fa-trash"></i></button>
                        </div>
                    </td>
                </tr>
            `).join('');
        } else {
            tbody.innerHTML = '<tr><td colspan="5" class="loading-cell">No accommodations found</td></tr>';
        }
    } catch (error) {
        console.error('Error loading accommodations:', error);
        showToast('Failed to load accommodations', 'error');
    }
}

// Open accommodation modal
function openAccommodationModal(acc = null) {
    const modal = document.getElementById('accommodationModal');
    const title = document.getElementById('accommodationModalTitle');
    
    if (acc) {
        title.textContent = 'Edit Accommodation';
        document.getElementById('accommodationId').value = acc.id;
        document.getElementById('accommodationType').value = acc.accommodation_type;
        document.getElementById('accommodationName').value = acc.name;
        document.getElementById('accommodationPrice').value = acc.price;
        document.getElementById('accommodationDescription').value = acc.description || '';
    } else {
        title.textContent = 'Add Accommodation';
        document.getElementById('accommodationForm').reset();
        document.getElementById('accommodationId').value = '';
    }
    
    modal.style.display = 'flex';
}

// Edit accommodation
async function editAccommodation(id) {
    try {
        const response = await fetch(`/api/accommodations/${id}/`);
        const result = await response.json();
        
        if (result.success) {
            openAccommodationModal(result.accommodation);
        }
    } catch (error) {
        console.error('Error:', error);
        showToast('Failed to load accommodation', 'error');
    }
}

// Save accommodation
async function saveAccommodation(event) {
    event.preventDefault();
    
    const data = {
        id: document.getElementById('accommodationId').value,
        accommodation_type: document.getElementById('accommodationType').value,
        name: document.getElementById('accommodationName').value,
        price: parseFloat(document.getElementById('accommodationPrice').value),
        description: document.getElementById('accommodationDescription').value
    };
    
    const method = data.id ? 'PUT' : 'POST';
    const url = data.id ? `/api/accommodations/${data.id}/` : '/api/accommodations/';
    
    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': getCSRFToken()
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showToast(`Accommodation ${data.id ? 'updated' : 'created'} successfully`, 'success');
            closeAccommodationModal();
            loadAccommodations();
        } else {
            showToast(result.error || 'Failed to save', 'error');
        }
    } catch (error) {
        console.error('Error saving accommodation:', error);
        showToast('Failed to save accommodation', 'error');
    }
}

// Delete accommodation
async function deleteAccommodation(id) {
    if (confirm('Are you sure you want to delete this accommodation?')) {
        try {
            const response = await fetch(`/api/accommodations/${id}/`, {
                method: 'DELETE',
                headers: { 'X-CSRFToken': getCSRFToken() }
            });
            
            const result = await response.json();
            
            if (result.success) {
                showToast('Accommodation deleted successfully', 'success');
                loadAccommodations();
            } else {
                showToast(result.error || 'Failed to delete', 'error');
            }
        } catch (error) {
            console.error('Error:', error);
            showToast('Failed to delete accommodation', 'error');
        }
    }
}

// Load meal plans
async function loadMealPlans() {
    try {
        const response = await fetch('/api/mealplans/');
        const result = await response.json();
        
        const tbody = document.getElementById('mealPlansTableBody');
        if (!tbody) return;
        
        if (result.success && result.mealplans && result.mealplans.length > 0) {
            tbody.innerHTML = result.mealplans.map(meal => `
                <tr>
                    <td>${escapeHtml(meal.meal_type)}</td>
                    <td>${escapeHtml(meal.name)}</td>
                    <td>${formatCurrency(meal.price)}</td>
                    <td>${escapeHtml(meal.description?.substring(0, 50)) || '-'}</td>
                    <td>
                        <div class="action-buttons">
                            <button class="action-btn action-edit" onclick="editMealPlan(${meal.id})"><i class="fas fa-edit"></i></button>
                            <button class="action-btn action-delete" onclick="deleteMealPlan(${meal.id})"><i class="fas fa-trash"></i></button>
                        </div>
                                        </td>
                </tr>
            `).join('');
        } else {
            tbody.innerHTML = '<tr><td colspan="5" class="loading-cell">No meal plans found</td></tr>';
        }
    } catch (error) {
        console.error('Error loading meal plans:', error);
        showToast('Failed to load meal plans', 'error');
    }
}

// Open meal plan modal
function openMealPlanModal(meal = null) {
    const modal = document.getElementById('mealPlanModal');
    const title = document.getElementById('mealPlanModalTitle');
    
    if (meal) {
        title.textContent = 'Edit Meal Plan';
        document.getElementById('mealPlanId').value = meal.id;
        document.getElementById('mealPlanType').value = meal.meal_type;
        document.getElementById('mealPlanName').value = meal.name;
        document.getElementById('mealPlanPrice').value = meal.price;
        document.getElementById('mealPlanDescription').value = meal.description || '';
    } else {
        title.textContent = 'Add Meal Plan';
        document.getElementById('mealPlanForm').reset();
        document.getElementById('mealPlanId').value = '';
    }
    
    modal.style.display = 'flex';
}

// Edit meal plan
async function editMealPlan(id) {
    try {
        const response = await fetch(`/api/mealplans/${id}/`);
        const result = await response.json();
        
        if (result.success) {
            openMealPlanModal(result.mealplan);
        }
    } catch (error) {
        console.error('Error:', error);
        showToast('Failed to load meal plan', 'error');
    }
}

// Save meal plan
async function saveMealPlan(event) {
    event.preventDefault();
    
    const data = {
        id: document.getElementById('mealPlanId').value,
        meal_type: document.getElementById('mealPlanType').value,
        name: document.getElementById('mealPlanName').value,
        price: parseFloat(document.getElementById('mealPlanPrice').value),
        description: document.getElementById('mealPlanDescription').value
    };
    
    const method = data.id ? 'PUT' : 'POST';
    const url = data.id ? `/api/mealplans/${data.id}/` : '/api/mealplans/';
    
    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': getCSRFToken()
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showToast(`Meal plan ${data.id ? 'updated' : 'created'} successfully`, 'success');
            closeMealPlanModal();
            loadMealPlans();
        } else {
            showToast(result.error || 'Failed to save', 'error');
        }
    } catch (error) {
        console.error('Error saving meal plan:', error);
        showToast('Failed to save meal plan', 'error');
    }
}

// Delete meal plan
async function deleteMealPlan(id) {
    if (confirm('Are you sure you want to delete this meal plan?')) {
        try {
            const response = await fetch(`/api/mealplans/${id}/`, {
                method: 'DELETE',
                headers: { 'X-CSRFToken': getCSRFToken() }
            });
            
            const result = await response.json();
            
            if (result.success) {
                showToast('Meal plan deleted successfully', 'success');
                loadMealPlans();
            } else {
                showToast(result.error || 'Failed to delete', 'error');
            }
        } catch (error) {
            console.error('Error:', error);
            showToast('Failed to delete meal plan', 'error');
        }
    }
}

// Load customers
async function loadCustomers() {
    try {
        const search = document.getElementById('customerSearch')?.value || '';
        const response = await fetch(`/api/customers/?search=${encodeURIComponent(search)}`);
        const result = await response.json();
        
        const tbody = document.getElementById('customersTableBody');
        if (!tbody) return;
        
        if (result.success && result.customers && result.customers.length > 0) {
            tbody.innerHTML = result.customers.map(customer => `
                <tr>
                    <td><strong>${escapeHtml(customer.name)}</strong></td>
                    <td>${escapeHtml(customer.email)}</td>
                    <td>${escapeHtml(customer.phone)}</td>
                    <td>${customer.total_bookings}</td>
                    <td>${formatCurrency(customer.total_spent)}</td>
                    <td>${customer.last_booking || 'N/A'}</td>
                    <td>
                        <div class="action-buttons">
                            <button class="action-btn action-view" onclick="viewCustomerBookings('${customer.email}')" title="View Bookings">
                                <i class="fas fa-eye"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');
        } else {
            tbody.innerHTML = '<tr><td colspan="7" class="loading-cell">No customers found</td></tr>';
        }
    } catch (error) {
        console.error('Error loading customers:', error);
        showToast('Failed to load customers', 'error');
    }
}

// View customer bookings
async function viewCustomerBookings(email) {
    try {
        const response = await fetch(`/api/get-all-bookings/?search=${encodeURIComponent(email)}`);
        const result = await response.json();
        
        if (result.success && result.bookings && result.bookings.length > 0) {
            const content = document.getElementById('viewBookingContent');
            if (content) {
                content.innerHTML = `
                    <h3 style="margin-bottom: 1rem;">Bookings for ${escapeHtml(email)}</h3>
                    ${result.bookings.map(booking => `
                        <div class="detail-section" style="margin-bottom: 1rem; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 1rem;">
                            <div class="detail-grid">
                                <div class="detail-item"><span class="detail-label">Booking ID</span><span class="detail-value">${escapeHtml(booking.booking_id)}</span></div>
                                <div class="detail-item"><span class="detail-label">Tour</span><span class="detail-value">${escapeHtml(booking.trip_name)}</span></div>
                                <div class="detail-item"><span class="detail-label">Travel Date</span><span class="detail-value">${booking.travel_date}</span></div>
                                <div class="detail-item"><span class="detail-label">Amount</span><span class="detail-value">${formatCurrency(booking.total_amount)}</span></div>
                                <div class="detail-item"><span class="detail-label">Status</span><span class="detail-value"><span class="status-badge status-${booking.booking_status}">${booking.booking_status}</span></span></div>
                            </div>
                        </div>
                    `).join('')}
                `;
                document.getElementById('viewBookingModal').style.display = 'flex';
            }
        } else {
            showToast('No bookings found for this customer', 'info');
        }
    } catch (error) {
        console.error('Error loading customer bookings:', error);
        showToast('Failed to load customer bookings', 'error');
    }
}

// Save discount settings
async function saveDiscountSettings(event) {
    event.preventDefault();
    
    const settings = {
        early_bird_discount: document.getElementById('earlyBirdDiscount').value,
        group_discount: document.getElementById('groupDiscount').value,
        group_discount_threshold: document.getElementById('groupDiscountThreshold').value
    };
    
    try {
        const response = await fetch('/api/settings/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': getCSRFToken()
            },
            body: JSON.stringify(settings)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showToast('Discount settings saved successfully', 'success');
        } else {
            showToast(result.error || 'Failed to save settings', 'error');
        }
    } catch (error) {
        console.error('Error saving settings:', error);
        showToast('Failed to save settings', 'error');
    }
}

// Save contact settings
async function saveContactSettings(event) {
    event.preventDefault();
    
    const settings = {
        contact_email: document.getElementById('contactEmail').value,
        support_email: document.getElementById('supportEmail').value,
        contact_phone: document.getElementById('contactPhone').value
    };
    
    try {
        const response = await fetch('/api/settings/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': getCSRFToken()
            },
            body: JSON.stringify(settings)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showToast('Contact settings saved successfully', 'success');
        } else {
            showToast(result.error || 'Failed to save settings', 'error');
        }
    } catch (error) {
        console.error('Error saving settings:', error);
        showToast('Failed to save settings', 'error');
    }
}

// Export bookings to CSV
async function exportBookings() {
    try {
        const status = document.getElementById('bookingStatusFilter')?.value || 'all';
        const url = `/api/export-bookings/?status=${status}`;
        window.location.href = url;
        showToast('Exporting bookings...', 'info');
    } catch (error) {
        console.error('Error exporting bookings:', error);
        showToast('Failed to export bookings', 'error');
    }
}

// Close modals
function closeTourModal() {
    document.getElementById('tourModal').style.display = 'none';
}

function closeAccommodationModal() {
    document.getElementById('accommodationModal').style.display = 'none';
}

function closeMealPlanModal() {
    document.getElementById('mealPlanModal').style.display = 'none';
}

function closeViewBookingModal() {
    document.getElementById('viewBookingModal').style.display = 'none';
}

// Helper function to get CSRF token
function getCSRFToken() {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, 10) === 'csrftoken=') {
                cookieValue = decodeURIComponent(cookie.substring(10));
                break;
            }
        }
    }
    return cookieValue;
}

// Helper function to format currency
function formatCurrency(amount) {
    if (!amount && amount !== 0) return '₹0';
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

// Helper function to escape HTML
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Show toast notification
function showToast(message, type = 'info') {
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) existingToast.remove();
    
    const toast = document.createElement('div');
    toast.className = `toast-notification toast-${type}`;
    toast.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
        <span>${escapeHtml(message)}</span>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modals = ['tourModal', 'accommodationModal', 'mealPlanModal', 'viewBookingModal'];
    modals.forEach(modalId => {
        const modal = document.getElementById(modalId);
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}