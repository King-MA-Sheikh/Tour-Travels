from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator, RegexValidator
from django.utils import timezone
import uuid

# Create your models here.

class Trip(models.Model):
    """Model for available trips/destinations"""
    
    TRIP_CHOICES = [
        ('himalayan', 'Himalayan Stargaze'),
        ('kerala', 'Kerala Backwaters'),
        ('rajasthan', 'Rajasthan Royals'),
        ('goa', 'Goa Beach Escape'),
    ]
    
    trip_id = models.CharField(max_length=20, unique=True, choices=TRIP_CHOICES)
    name = models.CharField(max_length=100)
    location = models.CharField(max_length=200)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    duration = models.CharField(max_length=50)
    description = models.TextField(blank=True)
    image_url = models.URLField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.name
    
    class Meta:
        ordering = ['name']


class Accommodation(models.Model):
    """Model for accommodation types and prices"""
    
    ACCOMMODATION_CHOICES = [
        ('standard', 'Standard (3-star)'),
        ('deluxe', 'Deluxe (4-star)'),
        ('premium', 'Premium (5-star)'),
        ('luxury', 'Luxury Suite'),
    ]
    
    accommodation_type = models.CharField(max_length=20, unique=True, choices=ACCOMMODATION_CHOICES)
    name = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    description = models.TextField(blank=True)
    
    def __str__(self):
        return self.name


class MealPlan(models.Model):
    """Model for meal plan options"""
    
    MEAL_CHOICES = [
        ('breakfast', 'Breakfast Only'),
        ('halfboard', 'Half Board (Breakfast + Dinner)'),
        ('fullboard', 'Full Board (All Meals)'),
    ]
    
    meal_type = models.CharField(max_length=20, unique=True, choices=MEAL_CHOICES)
    name = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    description = models.TextField(blank=True)
    
    def __str__(self):
        return self.name


class PaymentMethod(models.Model):
    """Model for payment methods"""
    
    PAYMENT_CHOICES = [
        ('card', 'Credit/Debit Card'),
        ('upi', 'UPI / QR Code'),
        ('netbanking', 'Net Banking'),
        ('wallet', 'Digital Wallet'),
    ]
    
    payment_type = models.CharField(max_length=20, unique=True, choices=PAYMENT_CHOICES)
    name = models.CharField(max_length=100)
    is_active = models.BooleanField(default=True)
    
    def __str__(self):
        return self.name


class Booking(models.Model):
    """Main booking model to store all booking information"""
    
    BOOKING_STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('cancelled', 'Cancelled'),
        ('completed', 'Completed'),
        ('refunded', 'Refunded'),
    ]
    
    # Booking Identifiers
    booking_id = models.CharField(max_length=50, unique=True, db_index=True)
    booking_date = models.DateTimeField(default=timezone.now)
    
    # Trip Details
    trip = models.ForeignKey(Trip, on_delete=models.CASCADE, related_name='bookings')
    travel_date = models.DateField()
    
    # Traveler Details
    adults = models.PositiveIntegerField(default=1, validators=[MinValueValidator(1), MaxValueValidator(20)])
    children = models.PositiveIntegerField(default=0, validators=[MaxValueValidator(10)])
    infants = models.PositiveIntegerField(default=0, validators=[MaxValueValidator(5)])
    
    # Preferences
    accommodation = models.ForeignKey(Accommodation, on_delete=models.SET_NULL, null=True, related_name='bookings')
    meal_plan = models.ForeignKey(MealPlan, on_delete=models.SET_NULL, null=True, related_name='bookings')
    
    # Customer Information
    customer_name = models.CharField(max_length=200, db_index=True)
    date_of_birth = models.DateField()
    gender = models.CharField(max_length=10, blank=True, choices=[('male', 'Male'), ('female', 'Female'), ('other', 'Other')])
    email = models.EmailField(db_index=True)
    phone = models.CharField(max_length=15, validators=[RegexValidator(regex=r'^\+?91?\d{10,15}$', message='Enter a valid phone number')])
    address = models.TextField()
    
    # Aadhar Information
    aadhar_number = models.CharField(max_length=14, unique=True)  # Format: XXXX-XXXX-XXXX
    
    # Emergency Contact
    emergency_contact_name = models.CharField(max_length=200, blank=True)
    emergency_contact_phone = models.CharField(max_length=15, blank=True)
    
    # Documents (store file paths or base64)
    user_photo = models.TextField(blank=True, help_text="Base64 encoded user photo")
    aadhar_photos = models.TextField(blank=True, help_text="JSON array of base64 encoded Aadhar photos")
    
    # Payment Information
    payment_method = models.ForeignKey(PaymentMethod, on_delete=models.SET_NULL, null=True)
    payment_status = models.CharField(max_length=20, default='pending', choices=[('pending', 'Pending'), ('completed', 'Completed'), ('failed', 'Failed'), ('refunded', 'Refunded')])
    payment_transaction_id = models.CharField(max_length=100, blank=True, null=True)
    
    # Price Breakdown
    base_price = models.DecimalField(max_digits=10, decimal_places=2)
    accommodation_price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    meal_price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    total_amount = models.DecimalField(max_digits=10, decimal_places=2)
    
    # Additional Information
    special_requests = models.TextField(blank=True)
    booking_status = models.CharField(max_length=20, default='pending', choices=BOOKING_STATUS_CHOICES)
    
    # Payment Details for each method (stored as JSON)
    payment_details = models.JSONField(default=dict, blank=True)
    
    # Metadata
    ip_address = models.GenericIPAddressField(blank=True, null=True)
    user_agent = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-booking_date']
        indexes = [
            models.Index(fields=['booking_id']),
            models.Index(fields=['email']),
            models.Index(fields=['phone']),
            models.Index(fields=['booking_status']),
            models.Index(fields=['travel_date']),
        ]
    
    def __str__(self):
        return f"{self.booking_id} - {self.customer_name} - {self.trip.name}"
    
    def save(self, *args, **kwargs):
        # Generate booking ID if not set
        if not self.booking_id:
            self.booking_id = f"NV{int(timezone.now().timestamp())}{uuid.uuid4().hex[:4].upper()}"
        super().save(*args, **kwargs)
    
    @property
    def total_travelers(self):
        return self.adults + self.children + self.infants
    
    @property
    def travelers_summary(self):
        travelers = f"{self.adults} Adult{'s' if self.adults != 1 else ''}"
        if self.children > 0:
            travelers += f", {self.children} Child{'ren' if self.children != 1 else ''}"
        if self.infants > 0:
            travelers += f", {self.infants} Infant{'s' if self.infants != 1 else ''}"
        return travelers


class BookingLog(models.Model):
    """Model to track booking activity and changes"""
    
    ACTION_CHOICES = [
        ('created', 'Created'),
        ('updated', 'Updated'),
        ('payment', 'Payment'),
        ('cancelled', 'Cancelled'),
        ('confirmed', 'Confirmed'),
        ('completed', 'Completed'),
    ]
    
    booking = models.ForeignKey(Booking, on_delete=models.CASCADE, related_name='logs')
    action = models.CharField(max_length=20, choices=ACTION_CHOICES)
    description = models.TextField()
    user_ip = models.GenericIPAddressField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.booking.booking_id} - {self.action} - {self.created_at}"


class Notification(models.Model):
    """Model for storing email/SMS notifications sent to customers"""
    
    NOTIFICATION_TYPE_CHOICES = [
        ('email', 'Email'),
        ('sms', 'SMS'),
        ('whatsapp', 'WhatsApp'),
    ]
    
    booking = models.ForeignKey(Booking, on_delete=models.CASCADE, related_name='notifications', null=True, blank=True)
    notification_type = models.CharField(max_length=20, choices=NOTIFICATION_TYPE_CHOICES)
    recipient = models.CharField(max_length=200)
    subject = models.CharField(max_length=500, blank=True)
    message = models.TextField()
    attachment_url = models.URLField(blank=True)
    status = models.CharField(max_length=20, default='pending', choices=[('pending', 'Pending'), ('sent', 'Sent'), ('failed', 'Failed')])
    sent_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.notification_type} to {self.recipient} - {self.status}"


class AdminSettings(models.Model):
    """Model for storing admin configurable settings"""
    
    SETTING_CHOICES = [
        ('early_bird_discount', 'Early Bird Discount Percentage'),
        ('group_discount', 'Group Discount Percentage'),
        ('group_discount_threshold', 'Group Discount Minimum Travelers'),
        ('cancellation_days', 'Free Cancellation Days'),
        ('cancellation_fee_percentage', 'Cancellation Fee Percentage'),
        ('contact_email', 'Contact Email'),
        ('contact_phone', 'Contact Phone'),
        ('support_email', 'Support Email'),
    ]
    
    setting_key = models.CharField(max_length=50, unique=True, choices=SETTING_CHOICES)
    setting_value = models.CharField(max_length=500)
    description = models.TextField(blank=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.setting_key}: {self.setting_value}"


class NewsletterSubscriber(models.Model):
    """Model for storing newsletter subscribers"""
    
    email = models.EmailField(unique=True)
    name = models.CharField(max_length=200, blank=True)
    is_active = models.BooleanField(default=True)
    subscribed_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.email