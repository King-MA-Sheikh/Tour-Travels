from django.contrib import admin
from .models import *

@admin.register(Trip)
class TripAdmin(admin.ModelAdmin):
    list_display = ['name', 'location', 'price', 'duration', 'is_active']
    list_filter = ['is_active', 'location']
    search_fields = ['name', 'location']
    list_editable = ['price', 'is_active']

@admin.register(Accommodation)
class AccommodationAdmin(admin.ModelAdmin):
    list_display = ['name', 'price']
    list_editable = ['price']

@admin.register(MealPlan)
class MealPlanAdmin(admin.ModelAdmin):
    list_display = ['name', 'price']
    list_editable = ['price']

@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ['booking_id', 'customer_name', 'trip', 'travel_date', 'total_amount', 'booking_status']
    list_filter = ['booking_status', 'payment_status', 'travel_date', 'booking_date']
    search_fields = ['booking_id', 'customer_name', 'email', 'phone', 'aadhar_number']
    list_editable = ['booking_status']
    readonly_fields = ['booking_id', 'booking_date', 'created_at', 'updated_at']
    date_hierarchy = 'booking_date'
    
    fieldsets = (
        ('Booking Information', {
            'fields': ('booking_id', 'booking_date', 'booking_status')
        }),
        ('Trip Details', {
            'fields': ('trip', 'travel_date')
        }),
        ('Traveler Details', {
            'fields': ('adults', 'children', 'infants')
        }),
        ('Preferences', {
            'fields': ('accommodation', 'meal_plan')
        }),
        ('Customer Information', {
            'fields': ('customer_name', 'date_of_birth', 'gender', 'email', 'phone', 'address')
        }),
        ('Aadhar & Emergency', {
            'fields': ('aadhar_number', 'emergency_contact_name', 'emergency_contact_phone')
        }),
        ('Payment Information', {
            'fields': ('payment_method', 'payment_status', 'payment_transaction_id', 'total_amount')
        }),
        ('Additional', {
            'fields': ('special_requests', 'payment_details', 'ip_address', 'user_agent')
        })
    )

@admin.register(BookingLog)
class BookingLogAdmin(admin.ModelAdmin):
    list_display = ['booking', 'action', 'created_at']
    list_filter = ['action', 'created_at']
    search_fields = ['booking__booking_id', 'description']

@admin.register(AdminSettings)
class AdminSettingsAdmin(admin.ModelAdmin):
    list_display = ['setting_key', 'setting_value']
    list_editable = ['setting_value']

@admin.register(NewsletterSubscriber)
class NewsletterSubscriberAdmin(admin.ModelAdmin):
    list_display = ['email', 'name', 'subscribed_at', 'is_active']
    list_filter = ['is_active', 'subscribed_at']
    search_fields = ['email', 'name']