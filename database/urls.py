from django.urls import path
from .views import *

urlpatterns = [
    # Frontend pages
    path('header/', header, name='header'),
    path('footer/', footer, name='footer'),
    path('', home, name='home'),
    path('destination/', destination, name='destination'),
    path('expeditions/', expeditions, name='expeditions'),
    path('gallery/', gallery, name='gallery'),
    path('contact/', contact, name='contact'),
    path('book/', book, name='book'),
    
    # Booking API endpoints
    path('api/save-booking/', save_booking, name='save_booking'),
    path('api/get-all-bookings/', get_all_bookings_api, name='get_all_bookings_api'),
    path('api/get-booking/<str:booking_id>/', get_single_booking_api, name='get_single_booking_api'),
    path('api/update-booking/<str:booking_id>/', update_booking_api, name='update_booking_api'),
    path('api/delete-booking/<str:booking_id>/', delete_booking_api, name='delete_booking_api'),
    path('api/export-bookings/', export_bookings_csv, name='export_bookings_csv'),
    
    # Admin
    path('booking-admin/', admin_bookings, name='booking_admin'),
    
    # Dashboard API endpoints
    path('api/dashboard-stats/', dashboard_stats_api, name='dashboard_stats_api'),
    path('api/booking-trend/', booking_trend_api, name='booking_trend_api'),
    path('api/popular-tours/', popular_tours_api, name='popular_tours_api'),
    path('api/recent-bookings/', recent_bookings_api, name='recent_bookings_api'),
    
    # Tours CRUD
    path('api/tours/', tours_api, name='tours_api'),
    path('api/tours/<int:tour_id>/', tours_api, name='tours_api_detail'),
    
    # Accommodations CRUD
    path('api/accommodations/', accommodations_api, name='accommodations_api'),
    path('api/accommodations/<int:acc_id>/', accommodations_api, name='accommodations_api_detail'),
    
    # Meal Plans CRUD
    path('api/mealplans/', mealplans_api, name='mealplans_api'),
    path('api/mealplans/<int:meal_id>/', mealplans_api, name='mealplans_api_detail'),
    
    # Customers
    path('api/customers/', customers_api, name='customers_api'),
    
    # Settings
    path('api/settings/', settings_api, name='settings_api'),
    
    # Admin dashboard page
    path('admin-dashboard/', admin_dashboard, name='admin_dashboard'),
]