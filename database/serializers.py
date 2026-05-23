from rest_framework import serializers
from .models import *

class BookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Booking
        fields = '__all__'
        read_only_fields = ['booking_id', 'booking_date', 'created_at', 'updated_at']
    
    def validate_aadhar_number(self, value):
        # Remove hyphens for validation
        cleaned = value.replace('-', '')
        if not cleaned.isdigit() or len(cleaned) != 12:
            raise serializers.ValidationError("Aadhar number must be 12 digits")
        return value

class TripSerializer(serializers.ModelSerializer):
    class Meta:
        model = Trip
        fields = '__all__'