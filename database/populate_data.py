from django.core.management.base import BaseCommand
from database.models import Trip, Accommodation, MealPlan, PaymentMethod

def populate_initial_data():
    # Add Trips
    trips = [
        {'trip_id': 'himalayan', 'name': 'Himalayan Stargaze', 'location': 'Ladakh, India', 'price': 58990, 'duration': '7 days / 6 nights'},
        {'trip_id': 'kerala', 'name': 'Kerala Backwaters', 'location': 'Alleppey, India', 'price': 32500, 'duration': '5 days / 4 nights'},
        {'trip_id': 'rajasthan', 'name': 'Rajasthan Royals', 'location': 'Jaisalmer, India', 'price': 45990, 'duration': '6 days / 5 nights'},
        {'trip_id': 'goa', 'name': 'Goa Beach Escape', 'location': 'Goa, India', 'price': 28990, 'duration': '4 days / 3 nights'},
    ]
    
    for trip_data in trips:
        Trip.objects.get_or_create(trip_id=trip_data['trip_id'], defaults=trip_data)
    
    # Add Accommodations
    accommodations = [
        {'accommodation_type': 'standard', 'name': 'Standard (3-star)', 'price': 0},
        {'accommodation_type': 'deluxe', 'name': 'Deluxe (4-star)', 'price': 8000},
        {'accommodation_type': 'premium', 'name': 'Premium (5-star)', 'price': 15000},
        {'accommodation_type': 'luxury', 'name': 'Luxury Suite', 'price': 30000},
    ]
    
    for acc in accommodations:
        Accommodation.objects.get_or_create(accommodation_type=acc['accommodation_type'], defaults=acc)
    
    # Add Meal Plans
    meals = [
        {'meal_type': 'breakfast', 'name': 'Breakfast Only', 'price': 0},
        {'meal_type': 'halfboard', 'name': 'Half Board (Breakfast + Dinner)', 'price': 6000},
        {'meal_type': 'fullboard', 'name': 'Full Board (All Meals)', 'price': 8000},
    ]
    
    for meal in meals:
        MealPlan.objects.get_or_create(meal_type=meal['meal_type'], defaults=meal)
    
    # Add Payment Methods
    payments = [
        {'payment_type': 'card', 'name': 'Credit/Debit Card'},
        {'payment_type': 'upi', 'name': 'UPI / QR Code'},
        {'payment_type': 'netbanking', 'name': 'Net Banking'},
        {'payment_type': 'wallet', 'name': 'Digital Wallet'},
    ]
    
    for payment in payments:
        PaymentMethod.objects.get_or_create(payment_type=payment['payment_type'], defaults=payment)
    
    print("Initial data populated successfully!")

if __name__ == "__main__":
    populate_initial_data()