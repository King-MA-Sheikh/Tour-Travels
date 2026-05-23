// book.js - Complete Fixed Version

// Trip data
const trips = {
    'himalayan': { name: 'Himalayan Stargaze', location: 'Ladakh, India', duration: '7 days / 6 nights', price: 58990 },
    'kerala': { name: 'Kerala Backwaters', location: 'Alleppey, India', duration: '5 days / 4 nights', price: 32500 },
    'rajasthan': { name: 'Rajasthan Royals', location: 'Jaisalmer, India', duration: '6 days / 5 nights', price: 45990 },
    'goa': { name: 'Goa Beach Escape', location: 'Goa, India', duration: '4 days / 3 nights', price: 28990 }
};

// State variables
let selectedTrip = 'himalayan';
let adults = 2;
let children = 0;
let infants = 0;
let accommodation = 'standard';
let mealPlan = 'breakfast';
let currentStep = 1;
let userPhotoData = '';
let aadharPhotos = [];

// Price mappings
const accommodationPrices = {
    'standard': 0,
    'deluxe': 8000,
    'premium': 15000,
    'luxury': 30000
};

const mealPrices = {
    'breakfast': 0,
    'halfboard': 6000,
    'fullboard': 8000
};

// Helper Functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

function calculateBasePrice() {
    const trip = trips[selectedTrip];
    if (!trip) return 0;
    
    let totalTravelers = adults + children;
    let baseAmount = trip.price * totalTravelers;
    
    // 50% discount for children
    if (children > 0) {
        baseAmount -= (trip.price * children * 0.5);
    }
    
    return baseAmount;
}

function calculateTotal() {
    const basePrice = calculateBasePrice();
    const accommodationPrice = accommodationPrices[accommodation] || 0;
    const mealPrice = mealPrices[mealPlan] || 0;
    return basePrice + accommodationPrice + mealPrice;
}

function updateSummary() {
    const trip = trips[selectedTrip];
    const travelDate = document.getElementById('travelDate')?.value || 'Not selected';
    const total = calculateTotal();
    const basePrice = calculateBasePrice();
    
    document.getElementById('summaryTrip').innerHTML = trip ? `${trip.name}` : 'None selected';
    document.getElementById('summaryDate').innerHTML = travelDate;
    document.getElementById('summaryAccommodation').innerHTML = 
        accommodation === 'standard' ? 'Standard (3-star)' :
        accommodation === 'deluxe' ? 'Deluxe (4-star)' :
        accommodation === 'premium' ? 'Premium (5-star)' : 'Luxury Suite';
    document.getElementById('summaryMeal').innerHTML = 
        mealPlan === 'breakfast' ? 'Breakfast Only' :
        mealPlan === 'halfboard' ? 'Half Board (Breakfast + Dinner)' : 'Full Board (All Meals)';
    
    let travelersText = `${adults} Adult${adults !== 1 ? 's' : ''}`;
    if (children > 0) travelersText += `, ${children} Child${children !== 1 ? 'ren' : ''}`;
    if (infants > 0) travelersText += `, ${infants} Infant${infants !== 1 ? 's' : ''}`;
    document.getElementById('summaryTravelers').innerHTML = travelersText;
    
    document.getElementById('summaryBasePrice').innerHTML = formatCurrency(basePrice);
    document.getElementById('summaryAccommodationPrice').innerHTML = formatCurrency(accommodationPrices[accommodation] || 0);
    document.getElementById('summaryMealPrice').innerHTML = formatCurrency(mealPrices[mealPlan] || 0);
    document.getElementById('summaryTotal').innerHTML = formatCurrency(total);
    
    // Update QR amount
    const qrAmountSpan = document.getElementById('qrAmount');
    if (qrAmountSpan) qrAmountSpan.innerHTML = formatCurrency(total);
}

function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotif = document.querySelector('.notification-toast');
    if (existingNotif) existingNotif.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification-toast ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#5f7ef2'};
        color: white;
        padding: 12px 20px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 9999;
        font-size: 14px;
        font-weight: 500;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

function validateStep(step) {
    if (step === 1) {
        if (!selectedTrip) {
            showNotification('Please select a trip', 'error');
            return false;
        }
        return true;
    }
    
    if (step === 2) {
        const travelDate = document.getElementById('travelDate')?.value;
        if (!travelDate) {
            showNotification('Please select travel date', 'error');
            return false;
        }
        return true;
    }
    
    if (step === 3) {
        const fullName = document.getElementById('fullName')?.value.trim();
        const email = document.getElementById('email')?.value.trim();
        const phone = document.getElementById('phone')?.value.trim();
        const address = document.getElementById('address')?.value.trim();
        
        if (!fullName) {
            showNotification('Please enter full name', 'error');
            return false;
        }
        if (!email || !email.includes('@')) {
            showNotification('Please enter valid email', 'error');
            return false;
        }
        if (!phone || phone.length < 10) {
            showNotification('Please enter valid phone number', 'error');
            return false;
        }
        if (!address) {
            showNotification('Please enter address', 'error');
            return false;
        }
        return true;
    }
    
    if (step === 4) {
        const aadharNumber = document.getElementById('aadharNumber')?.value.trim();
        if (!aadharNumber || aadharNumber.replace(/-/g, '').length !== 12) {
            showNotification('Please enter valid 12-digit Aadhar number', 'error');
            return false;
        }
        return true;
    }
    
    if (step === 5) {
        const termsCheckbox = document.getElementById('termsCheckbox');
        if (!termsCheckbox || !termsCheckbox.checked) {
            showNotification('Please accept Terms & Conditions', 'error');
            return false;
        }
        return true;
    }
    
    return true;
}

function goToStep(step) {
    // Validate current step before proceeding
    if (step > currentStep) {
        if (!validateStep(currentStep)) {
            return;
        }
    }
    
    // Hide all step contents
    for (let i = 1; i <= 5; i++) {
        const stepContent = document.getElementById(`step${i}`);
        if (stepContent) stepContent.style.display = 'none';
        
        const stepElement = document.querySelector(`.step[data-step="${i}"]`);
        if (stepElement) {
            stepElement.classList.remove('active');
            if (i < step) {
                stepElement.classList.add('completed');
            } else {
                stepElement.classList.remove('completed');
            }
        }
    }
    
    // Show current step content
    const currentStepContent = document.getElementById(`step${step}`);
    if (currentStepContent) currentStepContent.style.display = 'block';
    
    const currentStepElement = document.querySelector(`.step[data-step="${step}"]`);
    if (currentStepElement) currentStepElement.classList.add('active');
    
    currentStep = step;
    
    // Update navigation buttons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    if (prevBtn) {
        if (step > 1) {
            prevBtn.style.display = 'flex';
        } else {
            prevBtn.style.display = 'none';
        }
    }
    
    if (nextBtn && submitBtn) {
        if (step === 5) {
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'flex';
        } else {
            nextBtn.style.display = 'flex';
            submitBtn.style.display = 'none';
        }
    }
    
    updateSummary();
}

// Initialize event listeners
document.addEventListener('DOMContentLoaded', function() {
    
    // Trip selection
    const tripCards = document.querySelectorAll('.trip-card');
    tripCards.forEach(card => {
        card.addEventListener('click', () => {
            tripCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            selectedTrip = card.getAttribute('data-trip');
            updateSummary();
        });
        
        // Select first trip by default
        if (card.getAttribute('data-trip') === 'himalayan') {
            card.classList.add('selected');
        }
    });
    
    // Traveler counters
    const setupCounter = (type, min = 0, max = 20) => {
        const decrementBtn = document.querySelector(`.counter-btn[data-type="${type}"][data-change="-1"]`);
        const incrementBtn = document.querySelector(`.counter-btn[data-type="${type}"][data-change="1"]`);
        const countSpan = document.getElementById(`${type}Count`);
        
        if (decrementBtn) {
            decrementBtn.addEventListener('click', () => {
                let val = parseInt(countSpan.innerText);
                if (val > min) {
                    val--;
                    countSpan.innerText = val;
                    if (type === 'adults') adults = val;
                    if (type === 'children') children = val;
                    if (type === 'infants') infants = val;
                    updateSummary();
                }
            });
        }
        
        if (incrementBtn) {
            incrementBtn.addEventListener('click', () => {
                let val = parseInt(countSpan.innerText);
                if (val < max) {
                    val++;
                    countSpan.innerText = val;
                    if (type === 'adults') adults = val;
                    if (type === 'children') children = val;
                    if (type === 'infants') infants = val;
                    updateSummary();
                }
            });
        }
    };
    
    setupCounter('adults', 1, 20);
    setupCounter('children', 0, 10);
    setupCounter('infants', 0, 5);
    
    // Accommodation change
    const accommodationSelect = document.getElementById('accommodation');
    if (accommodationSelect) {
        accommodationSelect.addEventListener('change', (e) => {
            accommodation = e.target.value;
            updateSummary();
        });
    }
    
    // Meal plan change
    const mealRadios = document.querySelectorAll('input[name="mealPlan"]');
    mealRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (e.target.checked) {
                mealPlan = e.target.value;
                updateSummary();
            }
        });
    });
    
    // Travel date change
    const travelDateInput = document.getElementById('travelDate');
    if (travelDateInput) {
        travelDateInput.addEventListener('change', updateSummary);
    }
    
    // Payment method switching
    const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
    const cardDetails = document.getElementById('cardDetails');
    const upiDetails = document.getElementById('upiDetails');
    const netbankingDetails = document.getElementById('netbankingDetails');
    const walletDetails = document.getElementById('walletDetails');
    
    paymentMethods.forEach(method => {
        method.addEventListener('change', (e) => {
            const value = e.target.value;
            
            if (cardDetails) cardDetails.style.display = 'none';
            if (upiDetails) upiDetails.style.display = 'none';
            if (netbankingDetails) netbankingDetails.style.display = 'none';
            if (walletDetails) walletDetails.style.display = 'none';
            
            if (value === 'card' && cardDetails) cardDetails.style.display = 'block';
            if (value === 'upi' && upiDetails) upiDetails.style.display = 'block';
            if (value === 'netbanking' && netbankingDetails) netbankingDetails.style.display = 'block';
            if (value === 'wallet' && walletDetails) walletDetails.style.display = 'block';
        });
    });
    
    // Format card number
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\s/g, '');
            if (value.length > 16) value = value.slice(0, 16);
            value = value.replace(/(\d{4})/g, '$1 ').trim();
            e.target.value = value;
        });
    }
    
    // Format expiry date
    const expiryDateInput = document.getElementById('expiryDate');
    if (expiryDateInput) {
        expiryDateInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\//g, '');
            if (value.length > 4) value = value.slice(0, 4);
            if (value.length > 2) {
                value = value.slice(0, 2) + '/' + value.slice(2);
            }
            e.target.value = value;
        });
    }
    
    // Format Aadhar number
    const aadharInput = document.getElementById('aadharNumber');
    if (aadharInput) {
        aadharInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/-/g, '');
            if (value.length > 12) value = value.slice(0, 12);
            if (value.length > 8) {
                value = value.slice(0, 4) + '-' + value.slice(4, 8) + '-' + value.slice(8);
            } else if (value.length > 4) {
                value = value.slice(0, 4) + '-' + value.slice(4);
            }
            e.target.value = value;
        });
    }
    
    // User photo upload
    const userPhotoInput = document.getElementById('userPhoto');
    if (userPhotoInput) {
        userPhotoInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(evt) {
                    userPhotoData = evt.target.result;
                    const preview = document.getElementById('userPhotoPreview');
                    if (preview) {
                        preview.innerHTML = `<img src="${userPhotoData}" class="preview-image" style="width: 60px; height: 60px; border-radius: 8px; object-fit: cover;">`;
                    }
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    // Aadhar photos upload
    const aadharCardInput = document.getElementById('aadharCard');
    if (aadharCardInput) {
        aadharCardInput.addEventListener('change', (e) => {
            const files = Array.from(e.target.files);
            aadharPhotos = [];
            const preview = document.getElementById('aadharPreview');
            if (preview) preview.innerHTML = '';
            
            files.forEach(file => {
                const reader = new FileReader();
                reader.onload = function(evt) {
                    aadharPhotos.push(evt.target.result);
                    const img = document.createElement('img');
                    img.src = evt.target.result;
                    img.className = 'preview-image';
                    img.style.cssText = 'width: 60px; height: 60px; border-radius: 8px; object-fit: cover; margin-right: 5px;';
                    preview.appendChild(img);
                };
                reader.readAsDataURL(file);
            });
        });
    }
    
    // Navigation buttons
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentStep < 5) {
                goToStep(currentStep + 1);
            }
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentStep > 1) {
                goToStep(currentStep - 1);
            }
        });
    }
    
    // Step click navigation
    const steps = document.querySelectorAll('.step');
    steps.forEach(step => {
        step.addEventListener('click', () => {
            const stepNum = parseInt(step.getAttribute('data-step'));
            if (stepNum < currentStep) {
                goToStep(stepNum);
            } else if (stepNum === currentStep + 1 && validateStep(currentStep)) {
                goToStep(stepNum);
            }
        });
    });
    
    // ============================================
    // SUBMIT BOOKING - FIXED VERSION
    // ============================================
    if (submitBtn) {
        submitBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            
            if (!validateStep(5)) return;
            
            // Get payment method
            const selectedPaymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value;
            
            // Validate payment details
            if (selectedPaymentMethod === 'card') {
                const cardNumber = document.getElementById('cardNumber')?.value;
                const expiryDate = document.getElementById('expiryDate')?.value;
                const cvv = document.getElementById('cvv')?.value;
                
                if (!cardNumber || cardNumber.replace(/\s/g, '').length < 16) {
                    showNotification('Please enter valid card number', 'error');
                    return;
                }
                if (!expiryDate || !expiryDate.match(/^(0[1-9]|1[0-2])\/\d{2}$/)) {
                    showNotification('Please enter valid expiry date (MM/YY)', 'error');
                    return;
                }
                if (!cvv || cvv.length < 3) {
                    showNotification('Please enter valid CVV', 'error');
                    return;
                }
            }
            
            const travelDateEl = document.getElementById('travelDate');
            const travelDate = travelDateEl ? travelDateEl.value : '';
            
            if (!travelDate) {
                showNotification('Please select travel date', 'error');
                return;
            }
            
            // Collect all booking data
            const tripData = trips[selectedTrip];
            const basePrice = calculateBasePrice();
            const accommodationPriceVal = accommodationPrices[accommodation] || 0;
            const mealPriceVal = mealPrices[mealPlan] || 0;
            const totalAmount = basePrice + accommodationPriceVal + mealPriceVal;
            
            const bookingData = {
                trip_id: selectedTrip,
                travelDate: travelDate,
                adults: parseInt(document.getElementById('adultsCount')?.innerText || 1),
                children: parseInt(document.getElementById('childrenCount')?.innerText || 0),
                infants: parseInt(document.getElementById('infantsCount')?.innerText || 0),
                accommodation: accommodation,
                mealPlan: mealPlan,
                customer_name: document.getElementById('fullName')?.value.trim(),
                dob: document.getElementById('dob')?.value,
                gender: document.getElementById('gender')?.value,
                email: document.getElementById('email')?.value.trim(),
                phone: document.getElementById('phone')?.value.trim(),
                address: document.getElementById('address')?.value.trim(),
                aadharNumber: document.getElementById('aadharNumber')?.value.trim(),
                emergencyName: document.getElementById('emergencyName')?.value.trim(),
                emergencyPhone: document.getElementById('emergencyPhone')?.value.trim(),
                userPhoto: userPhotoData,
                aadharPhotos: aadharPhotos,
                paymentMethod: selectedPaymentMethod,
                basePrice: basePrice,
                accommodationPrice: accommodationPriceVal,
                mealPrice: mealPriceVal,
                totalAmount: totalAmount,
                specialRequests: document.getElementById('requests')?.value.trim() || '',
                paymentDetails: {},
                trip: {
                    name: tripData.name,
                    location: tripData.location,
                    duration: tripData.duration,
                    price: tripData.price
                }
            };
            
            // Add payment details
            if (selectedPaymentMethod === 'card') {
                bookingData.paymentDetails = {
                    cardNumber: document.getElementById('cardNumber')?.value,
                    cardholderName: document.getElementById('cardName')?.value,
                    expiryDate: document.getElementById('expiryDate')?.value
                };
            } else if (selectedPaymentMethod === 'upi') {
                bookingData.paymentDetails = {
                    upiId: document.getElementById('upiId')?.value
                };
            } else if (selectedPaymentMethod === 'netbanking') {
                const selectedBank = document.querySelector('input[name="bank"]:checked')?.value;
                bookingData.paymentDetails = {
                    bank: selectedBank,
                    userId: document.getElementById('netbankingUserId')?.value
                };
            } else if (selectedPaymentMethod === 'wallet') {
                bookingData.paymentDetails = {
                    wallet: document.querySelector('input[name="wallet"]:checked')?.value,
                    mobile: document.getElementById('walletMobile')?.value
                };
            }
            
            // Show loading state
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing Payment...';
            submitBtn.disabled = true;
            
            try {
                console.log('Sending booking data to server...', bookingData);
                
                // Send data to backend
                const response = await fetch('/api/save-booking/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRFToken': getCSRFToken()
                    },
                    body: JSON.stringify(bookingData)
                });
                
                const result = await response.json();
                console.log('Server response:', result);
                
                if (result.success) {
                    // Add booking ID to data for PDF
                    bookingData.bookingId = result.booking_id;
                    bookingData.booking_date = result.booking_date;
                    
                    showNotification(`✅ Payment Successful! Booking ID: ${result.booking_id}`, 'success');
                    
                    // Save to localStorage as backup
                    const bookings = JSON.parse(localStorage.getItem('nebulaBookings') || '[]');
                    bookings.push(bookingData);
                    localStorage.setItem('nebulaBookings', JSON.stringify(bookings));
                    
                    // Generate and download PDF receipt
                    generateReceipt(bookingData);
                    
                    // Show success message
                    setTimeout(() => {
                        const userChoice = confirm(
                            `🎉 BOOKING CONFIRMED SUCCESSFULLY!\n\n` +
                            `Booking ID: ${result.booking_id}\n` +
                            `Customer: ${bookingData.customer_name}\n` +
                            `Trip: ${trips[selectedTrip].name}\n` +
                            `Travel Date: ${travelDate}\n` +
                            `Total Amount: ${formatCurrency(bookingData.totalAmount)}\n\n` +
                            `A receipt has been downloaded.\n` +
                            `Would you like to make another booking?`
                        );
                        
                        if (userChoice) {
                            // Reset form
                            location.reload();
                        } else {
                            window.location.href = '/';
                        }
                    }, 500);
                } else {
                    showNotification(`❌ Booking Failed: ${result.error}`, 'error');
                    submitBtn.innerHTML = 'Confirm & Pay <i class="fas fa-lock"></i>';
                    submitBtn.disabled = false;
                }
            } catch (error) {
                console.error('Error:', error);
                showNotification('Network error. Please check your connection and try again.', 'error');
                submitBtn.innerHTML = 'Confirm & Pay <i class="fas fa-lock"></i>';
                submitBtn.disabled = false;
            }
        });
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
    
    // Generate receipt function
    function generateReceipt(bookingData) {
        const receiptHTML = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="UTF-8">
                <title>Tour Confirmation - Nebula Voyage</title>
                <style>
                    * { margin: 0; padding: 0; box-sizing: border-box; }
                    body {
                        font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
                        padding: 40px;
                        color: #333;
                        background: #f5f5f5;
                    }
                    .receipt {
                        max-width: 800px;
                        margin: 0 auto;
                        background: white;
                        box-shadow: 0 10px 40px rgba(0,0,0,0.1);
                        border-radius: 20px;
                        overflow: hidden;
                    }
                    .header {
                        text-align: center;
                        padding: 30px;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        color: white;
                    }
                    .logo { font-size: 32px; font-weight: bold; margin-bottom: 10px; }
                    .title { font-size: 24px; font-weight: bold; margin: 10px 0; }
                    .subtitle { font-size: 12px; opacity: 0.9; }
                    .ticket-badge {
                        background: #10b981;
                        color: white;
                        padding: 5px 15px;
                        border-radius: 20px;
                        display: inline-block;
                        font-size: 12px;
                        margin-top: 10px;
                    }
                    .content { padding: 30px; }
                    .info-grid {
                        display: grid;
                        grid-template-columns: repeat(2, 1fr);
                        gap: 20px;
                        margin: 20px 0;
                        background: #f8f9fa;
                        padding: 20px;
                        border-radius: 15px;
                    }
                    .field { margin-bottom: 15px; }
                    .field-label {
                        font-size: 11px;
                        color: #7f8c8d;
                        text-transform: uppercase;
                        letter-spacing: 1px;
                    }
                    .field-value {
                        font-size: 14px;
                        font-weight: 600;
                        color: #2c3e50;
                        margin-top: 5px;
                    }
                    .ticket {
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        color: white;
                        padding: 25px;
                        border-radius: 15px;
                        margin: 20px 0;
                        position: relative;
                        overflow: hidden;
                    }
                    .ticket::before {
                        content: '★';
                        position: absolute;
                        font-size: 120px;
                        opacity: 0.1;
                        right: -20px;
                        bottom: -30px;
                    }
                    .ticket-title { font-size: 18px; font-weight: bold; margin-bottom: 15px; }
                    .ticket-details {
                        display: flex;
                        justify-content: space-between;
                        flex-wrap: wrap;
                        gap: 15px;
                    }
                    .ticket-item { flex: 1; }
                    .ticket-item-label { font-size: 10px; opacity: 0.8; }
                    .ticket-item-value { font-size: 16px; font-weight: bold; margin-top: 5px; }
                    .price-breakdown {
                        background: #f8f9fa;
                        padding: 20px;
                        border-radius: 15px;
                        margin: 20px 0;
                    }
                    .price-row {
                        display: flex;
                        justify-content: space-between;
                        padding: 10px 0;
                        border-bottom: 1px solid #e0e0e0;
                    }
                    .price-row.total {
                        font-weight: bold;
                        font-size: 18px;
                        border-bottom: none;
                        margin-top: 10px;
                        padding-top: 15px;
                        border-top: 2px solid #667eea;
                    }
                    .footer {
                        text-align: center;
                        padding: 30px;
                        background: #f8f9fa;
                    }
                    .signature {
                        font-family: 'Brush Script MT', cursive;
                        font-size: 28px;
                        color: #667eea;
                        margin: 10px 0;
                    }
                    .stamp {
                        margin-top: 10px;
                        color: #e74c3c;
                        font-size: 12px;
                        font-weight: bold;
                    }
                    .print-btn {
                        background: #667eea;
                        color: white;
                        border: none;
                        padding: 12px 30px;
                        border-radius: 8px;
                        font-size: 14px;
                        cursor: pointer;
                        margin-top: 20px;
                        font-weight: 600;
                    }
                    .print-btn:hover { background: #5a67d8; }
                    @media print {
                        body { background: white; padding: 0; }
                        .print-btn { display: none; }
                        .receipt { box-shadow: none; margin: 0; }
                    }
                </style>
            </head>
            <body>
                <div class="receipt">
                    <div class="header">
                        <div class="logo">🌌 NEBULA VOYAGE</div>
                        <div class="title">Booking Confirmation Ticket</div>
                        <div class="subtitle">crafting dark-sky adventures & conscious exploration</div>
                        <div class="ticket-badge">✓ CONFIRMED</div>
                    </div>
                    
                    <div class="content">
                        <div class="info-grid">
                            <div class="field">
                                <div class="field-label">Booking ID</div>
                                <div class="field-value">${bookingData.bookingId}</div>
                            </div>
                            <div class="field">
                                <div class="field-label">Booking Date</div>
                                <div class="field-value">${new Date().toLocaleString('en-IN')}</div>
                            </div>
                            <div class="field">
                                <div class="field-label">Traveler Name</div>
                                <div class="field-value">${escapeHtml(bookingData.customer_name)}</div>
                            </div>
                            <div class="field">
                                <div class="field-label">Travel Date</div>
                                <div class="field-value">${new Date(bookingData.travelDate).toLocaleDateString('en-IN')}</div>
                            </div>
                        </div>
                        
                        <div class="ticket">
                            <div class="ticket-title">🎫 BOARDING PASS</div>
                            <div class="ticket-details">
                                <div class="ticket-item">
                                    <div class="ticket-item-label">DESTINATION</div>
                                    <div class="ticket-item-value">${escapeHtml(bookingData.trip.location)}</div>
                                </div>
                                <div class="ticket-item">
                                    <div class="ticket-item-label">EXPEDITION</div>
                                    <div class="ticket-item-value">${escapeHtml(bookingData.trip.name)}</div>
                                </div>
                                <div class="ticket-item">
                                    <div class="ticket-item-label">DURATION</div>
                                    <div class="ticket-item-value">${escapeHtml(bookingData.trip.duration)}</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="price-breakdown">
                            <div class="price-row">
                                <span>Base Price (${bookingData.adults} Adults + ${bookingData.children} Children)</span>
                                <span>${formatCurrency(bookingData.basePrice)}</span>
                            </div>
                            ${bookingData.accommodationPrice > 0 ? `
                            <div class="price-row">
                                <span>Accommodation Upgrade</span>
                                <span>${formatCurrency(bookingData.accommodationPrice)}</span>
                            </div>
                            ` : ''}
                            ${bookingData.mealPrice > 0 ? `
                            <div class="price-row">
                                <span>Meal Plan Upgrade</span>
                                <span>${formatCurrency(bookingData.mealPrice)}</span>
                            </div>
                            ` : ''}
                            <div class="price-row total">
                                <span>TOTAL AMOUNT</span>
                                <span>${formatCurrency(bookingData.totalAmount)}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="footer">
                        <div class="signature">King MA Sheikh</div>
                        <div>Authorized Signatory</div>
                        <div class="stamp">NEBULA VOYAGE • OFFICIAL STAMP</div>
                        <div style="font-size: 10px; color: #999; margin-top: 20px;">
                            This is a system generated ticket. Valid ID proof required at check-in.<br>
                            For support: support@nebulavoyage.com | +91 98765 43210
                        </div>
                        <button class="print-btn" onclick="window.print()">
                            🖨️ Print Receipt
                        </button>
                    </div>
                </div>
            </body>
            </html>
        `;
        
        // Create blob and download as HTML file
        const blob = new Blob([receiptHTML], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Nebula_Voyage_Receipt_${bookingData.bookingId}.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        // Show notification that receipt is downloaded
        showNotification('📄 Receipt downloaded successfully!', 'success');
        
        return true;
    }

    // Helper function to escape HTML (prevent XSS)
    function escapeHtml(str) {
        if (!str) return '';
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }
    
    // Initial update
    updateSummary();
    
    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});