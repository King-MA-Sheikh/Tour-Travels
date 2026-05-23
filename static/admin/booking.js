// Admin Bookings Management - Complete Working Version
let currentBookings = [];
let currentFilters = {
    search: '',
    status: 'all'
};

document.addEventListener('DOMContentLoaded', () => {
    loadBookings();
    
    // Setup event listeners
    const searchInput = document.getElementById('searchInput');
    const statusFilter = document.getElementById('statusFilter');
    const exportBtn = document.getElementById('exportBtn');
    
    if (searchInput) {
        searchInput.addEventListener('input', debounce(() => {
            currentFilters.search = searchInput.value;
            loadBookings();
        }, 500));
    }
    
    if (statusFilter) {
        statusFilter.addEventListener('change', () => {
            currentFilters.status = statusFilter.value;
            loadBookings();
        });
    }
    
    if (exportBtn) {
        exportBtn.addEventListener('click', exportBookings);
    }
});

// Debounce function for search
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

// Load bookings from API
async function loadBookings() {
    try {
        showLoading();
        
        let url = `/api/get-all-bookings/?search=${encodeURIComponent(currentFilters.search)}&status=${currentFilters.status}`;
        
        const response = await fetch(url);
        const result = await response.json();
        
        if (result.success) {
            currentBookings = result.bookings;
            updateStats(result.stats);
            renderBookingsTable(result.bookings);
        } else {
            showError(result.error || 'Failed to load bookings');
        }
    } catch (error) {
        console.error('Error loading bookings:', error);
        showError('Network error. Please check your connection.');
    }
}

// Update statistics cards
function updateStats(stats) {
    const totalBookingsEl = document.getElementById('totalBookings');
    const totalRevenueEl = document.getElementById('totalRevenue');
    const confirmedCountEl = document.getElementById('confirmedCount');
    const pendingCountEl = document.getElementById('pendingCount');
    const cancelledCountEl = document.getElementById('cancelledCount');
    const avgAmountEl = document.getElementById('avgAmount');
    
    if (totalBookingsEl) totalBookingsEl.textContent = stats.total_bookings || 0;
    if (totalRevenueEl) totalRevenueEl.textContent = formatCurrency(stats.total_revenue || 0);
    if (confirmedCountEl) confirmedCountEl.textContent = stats.confirmed_count || 0;
    if (pendingCountEl) pendingCountEl.textContent = stats.pending_count || 0;
    if (cancelledCountEl) cancelledCountEl.textContent = stats.cancelled_count || 0;
    if (avgAmountEl) avgAmountEl.textContent = formatCurrency(stats.avg_amount || 0);
}

// Render bookings table
function renderBookingsTable(bookings) {
    const tbody = document.getElementById('bookingsTableBody');
    
    if (!tbody) return;
    
    if (!bookings || bookings.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="loading-cell">
                    <i class="fas fa-inbox"></i> No bookings found
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = bookings.map(booking => `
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
                <select class="status-select" onchange="updateStatus('${booking.booking_id}', this.value)">
                    <option value="confirmed" ${booking.booking_status === 'confirmed' ? 'selected' : ''}>✓ Confirmed</option>
                    <option value="pending" ${booking.booking_status === 'pending' ? 'selected' : ''}>⏳ Pending</option>
                    <option value="cancelled" ${booking.booking_status === 'cancelled' ? 'selected' : ''}>✗ Cancelled</option>
                </select>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn action-view" onclick="viewBooking('${booking.booking_id}')" title="View Details">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn action-edit" onclick="editBooking('${booking.booking_id}')" title="Edit Booking">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn action-delete" onclick="deleteBooking('${booking.booking_id}')" title="Cancel Booking">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Update booking status
async function updateStatus(bookingId, newStatus) {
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
            loadBookings(); // Refresh the list
        } else {
            showToast(result.error || 'Failed to update status', 'error');
        }
    } catch (error) {
        console.error('Error updating status:', error);
        showToast('Failed to update status', 'error');
    }
}

// View booking details
async function viewBooking(bookingId) {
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
    const modalContent = document.getElementById('modalContent');
    
    if (!modalContent) return;
    
    modalContent.innerHTML = `
        <div class="detail-section">
            <h3><i class="fas fa-user"></i> Customer Information</h3>
            <div class="detail-grid">
                <div class="detail-item">
                    <span class="detail-label">Full Name</span>
                    <span class="detail-value">${escapeHtml(booking.customer_name)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Email</span>
                    <span class="detail-value">${escapeHtml(booking.email)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Phone</span>
                    <span class="detail-value">${escapeHtml(booking.phone)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Date of Birth</span>
                    <span class="detail-value">${booking.date_of_birth || 'N/A'}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Gender</span>
                    <span class="detail-value">${booking.gender || 'Not specified'}</span>
                </div>
                <div class="detail-item full-width">
                    <span class="detail-label">Address</span>
                    <span class="detail-value">${escapeHtml(booking.address)}</span>
                </div>
            </div>
        </div>
        
        <div class="detail-section">
            <h3><i class="fas fa-plane"></i> Trip Details</h3>
            <div class="detail-grid">
                <div class="detail-item">
                    <span class="detail-label">Trip</span>
                    <span class="detail-value">${escapeHtml(booking.trip_name)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Location</span>
                    <span class="detail-value">${escapeHtml(booking.trip_location)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Travel Date</span>
                    <span class="detail-value">${booking.travel_date}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Booking Date</span>
                    <span class="detail-value">${booking.booking_date}</span>
                </div>
            </div>
        </div>
        
        <div class="detail-section">
            <h3><i class="fas fa-users"></i> Travelers</h3>
            <div class="detail-grid">
                <div class="detail-item">
                    <span class="detail-label">Adults</span>
                    <span class="detail-value">${booking.adults}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Children</span>
                    <span class="detail-value">${booking.children}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Infants</span>
                    <span class="detail-value">${booking.infants}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Accommodation</span>
                    <span class="detail-value">${escapeHtml(booking.accommodation)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Meal Plan</span>
                    <span class="detail-value">${escapeHtml(booking.meal_plan)}</span>
                </div>
            </div>
        </div>
        
        <div class="detail-section">
            <h3><i class="fas fa-id-card"></i> Identification</h3>
            <div class="detail-grid">
                <div class="detail-item">
                    <span class="detail-label">Aadhar Number</span>
                    <span class="detail-value">${booking.aadhar_number || 'N/A'}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Emergency Contact</span>
                    <span class="detail-value">${escapeHtml(booking.emergency_contact_name) || 'N/A'}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Emergency Phone</span>
                    <span class="detail-value">${escapeHtml(booking.emergency_contact_phone) || 'N/A'}</span>
                </div>
            </div>
        </div>
        
        <div class="detail-section">
            <h3><i class="fas fa-credit-card"></i> Payment Information</h3>
            <div class="detail-grid">
                <div class="detail-item">
                    <span class="detail-label">Payment Method</span>
                    <span class="detail-value">${escapeHtml(booking.payment_method)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Transaction ID</span>
                    <span class="detail-value">${booking.payment_transaction_id || 'N/A'}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Payment Status</span>
                    <span class="detail-value">
                        <span class="status-badge status-${booking.payment_status}">${booking.payment_status}</span>
                    </span>
                </div>
            </div>
        </div>
        
        <div class="detail-section">
            <h3><i class="fas fa-chart-line"></i> Price Breakdown</h3>
            <div class="detail-grid">
                <div class="detail-item">
                    <span class="detail-label">Base Price</span>
                    <span class="detail-value">${formatCurrency(booking.base_price)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Accommodation Upgrade</span>
                    <span class="detail-value">${formatCurrency(booking.accommodation_price)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Meal Plan Upgrade</span>
                    <span class="detail-value">${formatCurrency(booking.meal_price)}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label"><strong>Total Amount</strong></span>
                    <span class="detail-value"><strong>${formatCurrency(booking.total_amount)}</strong></span>
                </div>
            </div>
        </div>
        
        ${booking.special_requests ? `
        <div class="detail-section">
            <h3><i class="fas fa-comment"></i> Special Requests</h3>
            <div class="detail-grid">
                <div class="detail-item full-width">
                    <span class="detail-value">${escapeHtml(booking.special_requests)}</span>
                </div>
            </div>
        </div>
        ` : ''}
    `;
    
    const modal = document.getElementById('viewModal');
    if (modal) modal.style.display = 'flex';
}

// Edit booking
async function editBooking(bookingId) {
    try {
        const response = await fetch(`/api/get-booking/${bookingId}/`);
        const result = await response.json();
        
        if (result.success) {
            showEditBookingModal(result.data);
        } else {
            showToast(result.error || 'Failed to load booking details', 'error');
        }
    } catch (error) {
        console.error('Error fetching booking details:', error);
        showToast('Failed to load booking details', 'error');
    }
}

// Show edit booking modal
function showEditBookingModal(booking) {
    const editFormContent = document.getElementById('editFormContent');
    
    if (!editFormContent) return;
    
    editFormContent.innerHTML = `
        <form onsubmit="saveBookingChanges('${booking.booking_id}', event)">
            <div class="form-group">
                <label>Customer Name *</label>
                <input type="text" name="customer_name" value="${escapeHtml(booking.customer_name)}" required>
            </div>
            
            <div class="form-row">
                <div class="form-group">
                    <label>Email *</label>
                    <input type="email" name="email" value="${escapeHtml(booking.email)}" required>
                </div>
                <div class="form-group">
                    <label>Phone *</label>
                    <input type="tel" name="phone" value="${escapeHtml(booking.phone)}" required>
                </div>
            </div>
            
            <div class="form-group">
                <label>Address</label>
                <textarea name="address" rows="3">${escapeHtml(booking.address)}</textarea>
            </div>
            
            <div class="form-row">
                <div class="form-group">
                    <label>Booking Status</label>
                    <select name="booking_status">
                        <option value="confirmed" ${booking.booking_status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
                        <option value="pending" ${booking.booking_status === 'pending' ? 'selected' : ''}>Pending</option>
                        <option value="cancelled" ${booking.booking_status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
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
            
            <div class="form-group">
                <label>Travel Date</label>
                <input type="date" name="travel_date" value="${booking.travel_date}">
            </div>
            
            <div class="form-actions">
                <button type="submit" class="btn-save">Save Changes</button>
                <button type="button" class="btn-cancel" onclick="closeEditModal()">Cancel</button>
            </div>
        </form>
    `;
    
    const modal = document.getElementById('editModal');
    if (modal) modal.style.display = 'flex';
}

// Save booking changes
async function saveBookingChanges(bookingId, event) {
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
            closeEditModal();
            loadBookings();
        } else {
            showToast(result.error || 'Failed to update booking', 'error');
        }
    } catch (error) {
        console.error('Error updating booking:', error);
        showToast('Failed to update booking', 'error');
    }
}

// Delete/Cancel booking
async function deleteBooking(bookingId) {
    if (confirm('Are you sure you want to cancel this booking? This action cannot be undone.')) {
        try {
            const response = await fetch(`/api/delete-booking/${bookingId}/`, {
                method: 'DELETE',
                headers: {
                    'X-CSRFToken': getCSRFToken()
                }
            });
            
            const result = await response.json();
            
            if (result.success) {
                showToast('Booking cancelled successfully', 'success');
                loadBookings();
            } else {
                showToast(result.error || 'Failed to cancel booking', 'error');
            }
        } catch (error) {
            console.error('Error cancelling booking:', error);
            showToast('Failed to cancel booking', 'error');
        }
    }
}

// Export bookings to CSV
async function exportBookings() {
    try {
        const url = `/api/export-bookings/?status=${currentFilters.status}`;
        window.location.href = url;
        showToast('Exporting bookings...', 'info');
    } catch (error) {
        console.error('Error exporting bookings:', error);
        showToast('Failed to export bookings', 'error');
    }
}

// Close modals
function closeModal() {
    const modal = document.getElementById('viewModal');
    if (modal) modal.style.display = 'none';
}

function closeEditModal() {
    const modal = document.getElementById('editModal');
    if (modal) modal.style.display = 'none';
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

// Show loading state
function showLoading() {
    const tbody = document.getElementById('bookingsTableBody');
    if (tbody) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="loading-cell">
                    <i class="fas fa-spinner fa-spin"></i> Loading bookings...
                </td>
            </tr>
        `;
    }
}

// Show error message
function showError(message) {
    const tbody = document.getElementById('bookingsTableBody');
    if (tbody) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="loading-cell">
                    <i class="fas fa-exclamation-circle"></i> ${message}
                </td>
            </tr>
        `;
    }
    showToast(message, 'error');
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
    const viewModal = document.getElementById('viewModal');
    const editModal = document.getElementById('editModal');
    
    if (event.target === viewModal) {
        closeModal();
    }
    if (event.target === editModal) {
        closeEditModal();
    }
}