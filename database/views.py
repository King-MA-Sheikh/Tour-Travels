from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from django.core.mail import send_mail
from django.conf import settings
import json
import uuid
from .utils import send_booking_confirmation_email
from datetime import datetime, timedelta
from .models import *
from django.db.models import Sum, Count, Avg, Q
from django.db.models.functions import TruncDate
from django.utils import timezone
from decimal import Decimal


# Trip data for reference
TRIPS_DATA = {
    'himalayan': {'name': 'Himalayan Stargaze', 'location': 'Ladakh, India', 'duration': '7 days / 6 nights', 'price': 58990},
    'kerala': {'name': 'Kerala Backwaters', 'location': 'Alleppey, India', 'duration': '5 days / 4 nights', 'price': 32500},
    'rajasthan': {'name': 'Rajasthan Royals', 'location': 'Jaisalmer, India', 'duration': '6 days / 5 nights', 'price': 45990},
    'goa': {'name': 'Goa Beach Escape', 'location': 'Goa, India', 'duration': '4 days / 3 nights', 'price': 28990},
}

def home(request):
    return render(request, 'home.html')

def destination(request):
    return render(request, 'destination.html')

def expeditions(request):
    return render(request, 'expeditions.html')

def gallery(request):
    return render(request, 'gallery.html')

def contact(request):
    return render(request, 'contact.html')

def header(request):
    return render(request, 'header.html')

def footer(request):
    return render(request, 'footer.html')

def book(request):
    return render(request, 'book.html')


@csrf_exempt
@require_http_methods(["POST"])
def save_booking(request):
    """Save booking data to database and return booking ID"""
    try:
        # Parse JSON data from request
        data = json.loads(request.body)
        
        print("=" * 50)
        print("Received Booking Data:")
        print(json.dumps(data, indent=2))
        print("=" * 50)
        
        # Get or create Trip
        trip_id = data.get('trip_id')
        
        # Trip data mapping
        TRIPS_DATA = {
            'himalayan': {'name': 'Himalayan Stargaze', 'location': 'Ladakh, India', 'duration': '7 days / 6 nights', 'price': 58990},
            'kerala': {'name': 'Kerala Backwaters', 'location': 'Alleppey, India', 'duration': '5 days / 4 nights', 'price': 32500},
            'rajasthan': {'name': 'Rajasthan Royals', 'location': 'Jaisalmer, India', 'duration': '6 days / 5 nights', 'price': 45990},
            'goa': {'name': 'Goa Beach Escape', 'location': 'Goa, India', 'duration': '4 days / 3 nights', 'price': 28990},
        }
        
        trip_data = TRIPS_DATA.get(trip_id, {})
        
        trip, trip_created = Trip.objects.get_or_create(
            trip_id=trip_id,
            defaults={
                'name': trip_data.get('name', data.get('trip', {}).get('name', 'Unknown')),
                'location': trip_data.get('location', data.get('trip', {}).get('location', '')),
                'price': trip_data.get('price', data.get('basePrice', 0) / max(data.get('adults', 1), 1)),
                'duration': trip_data.get('duration', data.get('trip', {}).get('duration', '')),
                'is_active': True
            }
        )
        
        # Get or create Accommodation
        accommodation_type = data.get('accommodation', 'standard')
        accommodation_prices = {'standard': 0, 'deluxe': 8000, 'premium': 15000, 'luxury': 30000}
        accommodation_names = {
            'standard': 'Standard (3-star)', 
            'deluxe': 'Deluxe (4-star)', 
            'premium': 'Premium (5-star)', 
            'luxury': 'Luxury Suite'
        }
        
        accommodation, acc_created = Accommodation.objects.get_or_create(
            accommodation_type=accommodation_type,
            defaults={
                'name': accommodation_names.get(accommodation_type, 'Standard'),
                'price': accommodation_prices.get(accommodation_type, 0)
            }
        )
        
        # Get or create Meal Plan
        meal_type = data.get('mealPlan', 'breakfast')
        meal_prices = {'breakfast': 0, 'halfboard': 6000, 'fullboard': 8000}
        meal_names = {
            'breakfast': 'Breakfast Only', 
            'halfboard': 'Half Board (Breakfast + Dinner)', 
            'fullboard': 'Full Board (All Meals)'
        }
        
        meal_plan, meal_created = MealPlan.objects.get_or_create(
            meal_type=meal_type,
            defaults={
                'name': meal_names.get(meal_type, 'Breakfast Only'),
                'price': meal_prices.get(meal_type, 0)
            }
        )
        
        # Get or create Payment Method
        payment_type = data.get('paymentMethod', 'card')
        payment_method, pay_created = PaymentMethod.objects.get_or_create(
            payment_type=payment_type,
            defaults={
                'name': payment_type.capitalize(),
                'is_active': True
            }
        )
        
        # Generate transaction ID
        import uuid
        from datetime import datetime
        transaction_id = f"TXN{datetime.now().strftime('%Y%m%d%H%M%S')}{uuid.uuid4().hex[:6].upper()}"
        
        # Handle Aadhar number (remove hyphens if present)
        aadhar_number = data.get('aadharNumber', '')
        aadhar_number_clean = aadhar_number.replace('-', '')
        
        # Handle user photo (limit length)
        user_photo = data.get('userPhoto', '')
        if len(user_photo) > 500:
            user_photo = user_photo[:500]
        
        # Handle aadhar photos
        aadhar_photos = data.get('aadharPhotos', [])
        
        # Create Booking
        booking = Booking.objects.create(
            trip=trip,
            travel_date=data.get('travelDate'),
            adults=int(data.get('adults', 1)),
            children=int(data.get('children', 0)),
            infants=int(data.get('infants', 0)),
            accommodation=accommodation,
            meal_plan=meal_plan,
            customer_name=data.get('customer_name', ''),
            date_of_birth=data.get('dob', '2000-01-01'),
            gender=data.get('gender', ''),
            email=data.get('email', ''),
            phone=data.get('phone', ''),
            address=data.get('address', ''),
            aadhar_number=aadhar_number_clean,
            emergency_contact_name=data.get('emergencyName', ''),
            emergency_contact_phone=data.get('emergencyPhone', ''),
            user_photo=user_photo,
            aadhar_photos=json.dumps(aadhar_photos),
            payment_method=payment_method,
            base_price=float(data.get('basePrice', 0)),
            accommodation_price=float(data.get('accommodationPrice', 0)),
            meal_price=float(data.get('mealPrice', 0)),
            total_amount=float(data.get('totalAmount', 0)),
            special_requests=data.get('specialRequests', ''),
            booking_status='confirmed',
            payment_status='completed',
            payment_transaction_id=transaction_id,
            payment_details=data.get('paymentDetails', {}),
            ip_address=get_client_ip(request),
            user_agent=request.META.get('HTTP_USER_AGENT', '')[:500]
        )
        
        # Create booking log
        BookingLog.objects.create(
            booking=booking,
            action='created',
            description="Booking created successfully via web",
            user_ip=get_client_ip(request)
        )
        
        print(f" Booking saved successfully! ID: {booking.booking_id}")
        
        # Try to send confirmation email (don't block on failure)
        try:
            send_booking_confirmation_email(booking)
        except Exception as email_error:
            print(f"Email sending skipped: {email_error}")
        
        return JsonResponse({
            'success': True,
            'booking_id': booking.booking_id,
            'booking_date': booking.booking_date.strftime('%Y-%m-%d %H:%M:%S'),
            'message': 'Booking saved successfully!'
        })
        
    except Exception as e:
        print(f"❌ Error saving booking: {str(e)}")
        import traceback
        traceback.print_exc()
        return JsonResponse({
            'success': False,
            'error': str(e)
        }, status=500)


def get_client_ip(request):
    """Get client IP address from request"""
    x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
    if x_forwarded_for:
        ip = x_forwarded_for.split(',')[0]
    else:
        ip = request.META.get('REMOTE_ADDR')
    return ip


@csrf_exempt
@require_http_methods(["GET"])
def get_booking_details(request, booking_id):
    """Get booking details for receipt"""
    try:
        booking = Booking.objects.select_related('trip', 'accommodation', 'meal_plan', 'payment_method').get(booking_id=booking_id)
        
        data = {
            'success': True,
            'booking': {
                'booking_id': booking.booking_id,
                'booking_date': booking.booking_date.strftime('%Y-%m-%d %H:%M:%S'),
                'customer_name': booking.customer_name,
                'email': booking.email,
                'phone': booking.phone,
                'address': booking.address,
                'trip_name': booking.trip.name,
                'trip_location': booking.trip.location,
                'trip_duration': booking.trip.duration,
                'travel_date': booking.travel_date.strftime('%Y-%m-%d'),
                'adults': booking.adults,
                'children': booking.children,
                'infants': booking.infants,
                'accommodation': booking.accommodation.name if booking.accommodation else 'Standard',
                'meal_plan': booking.meal_plan.name if booking.meal_plan else 'Breakfast Only',
                'base_price': float(booking.base_price),
                'accommodation_price': float(booking.accommodation_price),
                'meal_price': float(booking.meal_price),
                'total_amount': float(booking.total_amount),
                'payment_method': booking.payment_method.name if booking.payment_method else 'N/A',
                'payment_transaction_id': booking.payment_transaction_id,
                'booking_status': booking.booking_status,
            }
        }
        
        return JsonResponse(data)
        
    except Booking.DoesNotExist:
        return JsonResponse({'success': False, 'error': 'Booking not found'}, status=404)
    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)}, status=500)


def send_confirmation_email(booking):
    """Send confirmation email to customer"""
    try:
        subject = f'Booking Confirmation - {booking.booking_id} | Nebula Voyage'
        message = f"""
        Dear {booking.customer_name},

        Thank you for booking with Nebula Voyage!

        Booking Details:
        Booking ID: {booking.booking_id}
        Trip: {booking.trip.name}
        Travel Date: {booking.travel_date}
        Total Amount: ₹{booking.total_amount}

        We look forward to serving you!

        Best regards,
        Nebula Voyage Team
        """
        
        send_mail(
            subject,
            message,
            settings.DEFAULT_FROM_EMAIL,
            [booking.email],
            fail_silently=True,
        )
    except Exception as e:
        print(f"Email sending failed: {e}")


def admin_bookings(request):
    """Admin view to manage all bookings"""
    return render(request, 'admin/booking.html')


@csrf_exempt
@require_http_methods(["GET"])
def get_all_bookings(request):
    """API endpoint to get all bookings for admin panel"""
    try:
        bookings = Booking.objects.select_related('trip').all().order_by('-booking_date')
        
        bookings_list = []
        for booking in bookings:
            bookings_list.append({
                'id': booking.id,
                'booking_id': booking.booking_id,
                'customer_name': booking.customer_name,
                'email': booking.email,
                'phone': booking.phone,
                'trip_name': booking.trip.name if booking.trip else 'N/A',
                'travel_date': booking.travel_date.strftime('%Y-%m-%d'),
                'total_amount': float(booking.total_amount),
                'booking_status': booking.booking_status,
                'payment_status': booking.payment_status,
                'booking_date': booking.booking_date.strftime('%Y-%m-%d %H:%M:%S'),
            })
        
        return JsonResponse({
            'success': True,
            'bookings': bookings_list
        })
        
    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)}, status=500)
    
    
@csrf_exempt
@require_http_methods(["GET"])
def get_all_bookings_api(request):
    """API endpoint to get all bookings for admin panel with filters"""
    try:
        bookings = Booking.objects.select_related('trip', 'accommodation', 'meal_plan', 'payment_method').all()
        
        # Apply search filter
        search = request.GET.get('search', '')
        if search:
            bookings = bookings.filter(
                models.Q(booking_id__icontains=search) |
                models.Q(customer_name__icontains=search) |
                models.Q(email__icontains=search) |
                models.Q(phone__icontains=search)
            )
        
        # Apply status filter
        status = request.GET.get('status', 'all')
        if status != 'all':
            bookings = bookings.filter(booking_status=status)
        
        # Calculate stats
        total_bookings = bookings.count()
        total_revenue = bookings.aggregate(total=Sum('total_amount'))['total'] or Decimal('0')
        confirmed_count = bookings.filter(booking_status='confirmed').count()
        pending_count = bookings.filter(booking_status='pending').count()
        cancelled_count = bookings.filter(booking_status='cancelled').count()
        avg_amount = bookings.aggregate(avg=Avg('total_amount'))['avg'] or Decimal('0')
        
        # Prepare bookings list
        bookings_list = []
        for booking in bookings:
            bookings_list.append({
                'id': booking.id,
                'booking_id': booking.booking_id,
                'customer_name': booking.customer_name,
                'email': booking.email,
                'phone': booking.phone,
                'trip_name': booking.trip.name if booking.trip else 'N/A',
                'trip_location': booking.trip.location if booking.trip else 'N/A',
                'travel_date': booking.travel_date.strftime('%Y-%m-%d'),
                'total_amount': float(booking.total_amount),
                'booking_status': booking.booking_status,
                'payment_status': booking.payment_status,
                'booking_date': booking.booking_date.strftime('%Y-%m-%d %H:%M:%S'),
                'base_price': float(booking.base_price),
                'accommodation_price': float(booking.accommodation_price),
                'meal_price': float(booking.meal_price),
                'adults': booking.adults,
                'children': booking.children,
                'infants': booking.infants,
                'accommodation': booking.accommodation.name if booking.accommodation else 'Standard',
                'meal_plan': booking.meal_plan.name if booking.meal_plan else 'Breakfast Only',
                'date_of_birth': booking.date_of_birth.strftime('%Y-%m-%d') if booking.date_of_birth else '',
                'gender': booking.gender,
                'address': booking.address,
                'aadhar_number': booking.aadhar_number,
                'emergency_contact_name': booking.emergency_contact_name,
                'emergency_contact_phone': booking.emergency_contact_phone,
                'payment_method': booking.payment_method.name if booking.payment_method else 'N/A',
                'payment_transaction_id': booking.payment_transaction_id,
                'special_requests': booking.special_requests,
            })
        
        return JsonResponse({
            'success': True,
            'bookings': bookings_list,
            'stats': {
                'total_bookings': total_bookings,
                'total_revenue': float(total_revenue),
                'confirmed_count': confirmed_count,
                'pending_count': pending_count,
                'cancelled_count': cancelled_count,
                'avg_amount': float(avg_amount),
            }
        })
        
    except Exception as e:
        print(f"Error in get_all_bookings_api: {str(e)}")
        import traceback
        traceback.print_exc()
        return JsonResponse({'success': False, 'error': str(e)}, status=500)


@csrf_exempt
@require_http_methods(["GET"])
def get_single_booking_api(request, booking_id):
    """API endpoint to get single booking details"""
    try:
        booking = Booking.objects.select_related('trip', 'accommodation', 'meal_plan', 'payment_method').get(booking_id=booking_id)
        
        data = {
            'success': True,
            'data': {
                'booking_id': booking.booking_id,
                'booking_date': booking.booking_date.strftime('%Y-%m-%d %H:%M:%S'),
                'customer_name': booking.customer_name,
                'email': booking.email,
                'phone': booking.phone,
                'date_of_birth': booking.date_of_birth.strftime('%Y-%m-%d'),
                'gender': booking.gender,
                'address': booking.address,
                'aadhar_number': booking.aadhar_number,
                'emergency_contact_name': booking.emergency_contact_name,
                'emergency_contact_phone': booking.emergency_contact_phone,
                'trip_name': booking.trip.name,
                'trip_location': booking.trip.location,
                'travel_date': booking.travel_date.strftime('%Y-%m-%d'),
                'adults': booking.adults,
                'children': booking.children,
                'infants': booking.infants,
                'accommodation': booking.accommodation.name if booking.accommodation else 'Standard',
                'meal_plan': booking.meal_plan.name if booking.meal_plan else 'Breakfast Only',
                'base_price': float(booking.base_price),
                'accommodation_price': float(booking.accommodation_price),
                'meal_price': float(booking.meal_price),
                'total_amount': float(booking.total_amount),
                'payment_method': booking.payment_method.name if booking.payment_method else 'N/A',
                'payment_transaction_id': booking.payment_transaction_id,
                'payment_status': booking.payment_status,
                'booking_status': booking.booking_status,
                'special_requests': booking.special_requests,
            }
        }
        
        return JsonResponse(data)
        
    except Booking.DoesNotExist:
        return JsonResponse({'success': False, 'error': 'Booking not found'}, status=404)
    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)}, status=500)


@csrf_exempt
@require_http_methods(["PUT"])
def update_booking_api(request, booking_id):
    """API endpoint to update booking details"""
    try:
        booking = Booking.objects.get(booking_id=booking_id)
        data = json.loads(request.body)
        
        # Update fields
        if 'customer_name' in data:
            booking.customer_name = data['customer_name']
        if 'email' in data:
            booking.email = data['email']
        if 'phone' in data:
            booking.phone = data['phone']
        if 'address' in data:
            booking.address = data['address']
        if 'booking_status' in data:
            booking.booking_status = data['booking_status']
        if 'payment_status' in data:
            booking.payment_status = data['payment_status']
        
        booking.save()
        
        # Create log entry
        BookingLog.objects.create(
            booking=booking,
            action='updated',
            description=f"Booking updated via admin panel",
            user_ip=get_client_ip(request)
        )
        
        return JsonResponse({'success': True, 'message': 'Booking updated successfully'})
        
    except Booking.DoesNotExist:
        return JsonResponse({'success': False, 'error': 'Booking not found'}, status=404)
    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)}, status=500)


@csrf_exempt
@require_http_methods(["DELETE"])
def delete_booking_api(request, booking_id):
    """API endpoint to cancel/delete booking"""
    try:
        booking = Booking.objects.get(booking_id=booking_id)
        
        # Instead of deleting, mark as cancelled
        booking.booking_status = 'cancelled'
        booking.save()
        
        # Create log entry
        BookingLog.objects.create(
            booking=booking,
            action='cancelled',
            description=f"Booking cancelled via admin panel",
            user_ip=get_client_ip(request)
        )
        
        return JsonResponse({'success': True, 'message': 'Booking cancelled successfully'})
        
    except Booking.DoesNotExist:
        return JsonResponse({'success': False, 'error': 'Booking not found'}, status=404)
    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)}, status=500)


@csrf_exempt
@require_http_methods(["POST", "GET"])
def export_bookings_csv(request):
    """API endpoint to export bookings as CSV"""
    try:
        import csv
        from django.http import HttpResponse
        
        bookings = Booking.objects.select_related('trip', 'accommodation', 'meal_plan', 'payment_method').all()
        
        # Apply filters if provided
        status = request.GET.get('status', 'all')
        if status != 'all':
            bookings = bookings.filter(booking_status=status)
        
        # Create CSV response
        response = HttpResponse(content_type='text/csv')
        response['Content-Disposition'] = 'attachment; filename="nebula_bookings_export.csv"'
        
        writer = csv.writer(response)
        writer.writerow([
            'Booking ID', 'Customer Name', 'Email', 'Phone', 'Trip', 'Travel Date',
            'Adults', 'Children', 'Infants', 'Accommodation', 'Meal Plan',
            'Base Price', 'Accommodation Price', 'Meal Price', 'Total Amount',
            'Payment Method', 'Payment Status', 'Booking Status', 'Booking Date'
        ])
        
        for booking in bookings:
            writer.writerow([
                booking.booking_id,
                booking.customer_name,
                booking.email,
                booking.phone,
                booking.trip.name,
                booking.travel_date.strftime('%Y-%m-%d'),
                booking.adults,
                booking.children,
                booking.infants,
                booking.accommodation.name if booking.accommodation else 'Standard',
                booking.meal_plan.name if booking.meal_plan else 'Breakfast Only',
                float(booking.base_price),
                float(booking.accommodation_price),
                float(booking.meal_price),
                float(booking.total_amount),
                booking.payment_method.name if booking.payment_method else 'N/A',
                booking.payment_status,
                booking.booking_status,
                booking.booking_date.strftime('%Y-%m-%d %H:%M:%S')
            ])
        
        return response
        
    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)}, status=500)
    
    
@csrf_exempt
@require_http_methods(["GET"])
def dashboard_stats_api(request):
    """Get dashboard statistics"""
    try:
        total_bookings = Booking.objects.count()
        total_revenue = Booking.objects.aggregate(total=Sum('total_amount'))['total'] or Decimal('0')
        total_tours = Trip.objects.filter(is_active=True).count()
        total_customers = Booking.objects.values('email').distinct().count()
        pending_count = Booking.objects.filter(booking_status='pending').count()
        
        return JsonResponse({
            'success': True,
            'stats': {
                'total_bookings': total_bookings,
                'total_revenue': float(total_revenue),
                'total_tours': total_tours,
                'total_customers': total_customers,
                'pending_count': pending_count,
            }
        })
    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)})

@csrf_exempt
@require_http_methods(["GET"])
def booking_trend_api(request):
    """Get booking trend data for chart"""
    try:
        days = int(request.GET.get('days', 7))
        end_date = timezone.now().date()
        start_date = end_date - timedelta(days=days)
        
        # Group bookings by date
        bookings = Booking.objects.filter(
            booking_date__date__gte=start_date,
            booking_date__date__lte=end_date
        ).extra({'date': "date(booking_date)"}).values('date').annotate(count=Count('id')).order_by('date')
        
        # Create date range
        date_range = []
        for i in range(days):
            date = start_date + timedelta(days=i)
            date_range.append(date.strftime('%Y-%m-%d'))
        
        # Map counts to dates
        booking_counts = {str(b['date']): b['count'] for b in bookings}
        values = [booking_counts.get(date, 0) for date in date_range]
        
        return JsonResponse({
            'success': True,
            'data': {
                'labels': date_range,
                'values': values
            }
        })
    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)})

@csrf_exempt
@require_http_methods(["GET"])
def popular_tours_api(request):
    """Get popular tours data for chart"""
    try:
        # Get booking counts per trip
        popular = Trip.objects.filter(
            bookings__isnull=False
        ).annotate(
            booking_count=Count('bookings')
        ).order_by('-booking_count')[:5]
        
        labels = [trip.name for trip in popular]
        values = [trip.booking_count for trip in popular]
        
        return JsonResponse({
            'success': True,
            'data': {
                'labels': labels,
                'values': values
            }
        })
    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)})

@csrf_exempt
@require_http_methods(["GET"])
def recent_bookings_api(request):
    """Get recent bookings for dashboard"""
    try:
        bookings = Booking.objects.select_related('trip').order_by('-booking_date')[:5]
        
        bookings_list = []
        for booking in bookings:
            bookings_list.append({
                'booking_id': booking.booking_id,
                'customer_name': booking.customer_name,
                'trip_name': booking.trip.name,
                'travel_date': booking.travel_date.strftime('%Y-%m-%d'),
                'total_amount': float(booking.total_amount),
                'booking_status': booking.booking_status,
            })
        
        return JsonResponse({
            'success': True,
            'bookings': bookings_list
        })
    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)})

@csrf_exempt
@require_http_methods(["GET", "POST", "PUT", "DELETE"])
def tours_api(request, tour_id=None):
    """CRUD operations for tours"""
    try:
        if request.method == 'GET':
            if tour_id:
                tour = Trip.objects.get(id=tour_id)
                return JsonResponse({
                    'success': True,
                    'tour': {
                        'id': tour.id,
                        'trip_id': tour.trip_id,
                        'name': tour.name,
                        'location': tour.location,
                        'price': float(tour.price),
                        'duration': tour.duration,
                        'description': tour.description,
                        'image_url': tour.image_url,
                        'is_active': tour.is_active,
                    }
                })
            else:
                tours = Trip.objects.all()
                tours_list = []
                for tour in tours:
                    tours_list.append({
                        'id': tour.id,
                        'trip_id': tour.trip_id,
                        'name': tour.name,
                        'location': tour.location,
                        'price': float(tour.price),
                        'duration': tour.duration,
                        'description': tour.description,
                        'image_url': tour.image_url,
                        'is_active': tour.is_active,
                    })
                return JsonResponse({'success': True, 'tours': tours_list})
        
        elif request.method == 'POST':
            data = json.loads(request.body)
            tour = Trip.objects.create(
                trip_id=data['trip_id'],
                name=data['name'],
                location=data['location'],
                price=data['price'],
                duration=data['duration'],
                description=data.get('description', ''),
                image_url=data.get('image_url', ''),
                is_active=data.get('is_active', True)
            )
            return JsonResponse({'success': True, 'tour_id': tour.id})
        
        elif request.method == 'PUT':
            data = json.loads(request.body)
            tour = Trip.objects.get(id=tour_id)
            tour.trip_id = data.get('trip_id', tour.trip_id)
            tour.name = data.get('name', tour.name)
            tour.location = data.get('location', tour.location)
            tour.price = data.get('price', tour.price)
            tour.duration = data.get('duration', tour.duration)
            tour.description = data.get('description', tour.description)
            tour.image_url = data.get('image_url', tour.image_url)
            tour.is_active = data.get('is_active', tour.is_active)
            tour.save()
            return JsonResponse({'success': True})
        
        elif request.method == 'DELETE':
            tour = Trip.objects.get(id=tour_id)
            tour.delete()
            return JsonResponse({'success': True})
            
    except Trip.DoesNotExist:
        return JsonResponse({'success': False, 'error': 'Tour not found'}, status=404)
    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)}, status=500)

@csrf_exempt
@require_http_methods(["GET", "POST", "PUT", "DELETE"])
def accommodations_api(request, acc_id=None):
    """CRUD operations for accommodations"""
    try:
        if request.method == 'GET':
            if acc_id:
                acc = Accommodation.objects.get(id=acc_id)
                return JsonResponse({
                    'success': True,
                    'accommodation': {
                        'id': acc.id,
                        'accommodation_type': acc.accommodation_type,
                        'name': acc.name,
                        'price': float(acc.price),
                        'description': acc.description,
                    }
                })
            else:
                accommodations = Accommodation.objects.all()
                acc_list = []
                for acc in accommodations:
                    acc_list.append({
                        'id': acc.id,
                        'accommodation_type': acc.accommodation_type,
                        'name': acc.name,
                        'price': float(acc.price),
                        'description': acc.description,
                    })
                return JsonResponse({'success': True, 'accommodations': acc_list})
        
        elif request.method == 'POST':
            data = json.loads(request.body)
            acc = Accommodation.objects.create(
                accommodation_type=data['accommodation_type'],
                name=data['name'],
                price=data['price'],
                description=data.get('description', '')
            )
            return JsonResponse({'success': True, 'accommodation_id': acc.id})
        
        elif request.method == 'PUT':
            data = json.loads(request.body)
            acc = Accommodation.objects.get(id=acc_id)
            acc.accommodation_type = data.get('accommodation_type', acc.accommodation_type)
            acc.name = data.get('name', acc.name)
            acc.price = data.get('price', acc.price)
            acc.description = data.get('description', acc.description)
            acc.save()
            return JsonResponse({'success': True})
        
        elif request.method == 'DELETE':
            acc = Accommodation.objects.get(id=acc_id)
            acc.delete()
            return JsonResponse({'success': True})
            
    except Accommodation.DoesNotExist:
        return JsonResponse({'success': False, 'error': 'Accommodation not found'}, status=404)
    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)}, status=500)

@csrf_exempt
@require_http_methods(["GET", "POST", "PUT", "DELETE"])
def mealplans_api(request, meal_id=None):
    """CRUD operations for meal plans"""
    try:
        if request.method == 'GET':
            if meal_id:
                meal = MealPlan.objects.get(id=meal_id)
                return JsonResponse({
                    'success': True,
                    'mealplan': {
                        'id': meal.id,
                        'meal_type': meal.meal_type,
                        'name': meal.name,
                        'price': float(meal.price),
                        'description': meal.description,
                    }
                })
            else:
                meals = MealPlan.objects.all()
                meal_list = []
                for meal in meals:
                    meal_list.append({
                        'id': meal.id,
                        'meal_type': meal.meal_type,
                        'name': meal.name,
                        'price': float(meal.price),
                        'description': meal.description,
                    })
                return JsonResponse({'success': True, 'mealplans': meal_list})
        
        elif request.method == 'POST':
            data = json.loads(request.body)
            meal = MealPlan.objects.create(
                meal_type=data['meal_type'],
                name=data['name'],
                price=data['price'],
                description=data.get('description', '')
            )
            return JsonResponse({'success': True, 'mealplan_id': meal.id})
        
        elif request.method == 'PUT':
            data = json.loads(request.body)
            meal = MealPlan.objects.get(id=meal_id)
            meal.meal_type = data.get('meal_type', meal.meal_type)
            meal.name = data.get('name', meal.name)
            meal.price = data.get('price', meal.price)
            meal.description = data.get('description', meal.description)
            meal.save()
            return JsonResponse({'success': True})
        
        elif request.method == 'DELETE':
            meal = MealPlan.objects.get(id=meal_id)
            meal.delete()
            return JsonResponse({'success': True})
            
    except MealPlan.DoesNotExist:
        return JsonResponse({'success': False, 'error': 'Meal plan not found'}, status=404)
    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)}, status=500)

@csrf_exempt
@require_http_methods(["GET"])
def customers_api(request):
    """Get customers with their booking history"""
    try:
        search = request.GET.get('search', '')
        
        # Get unique customers from bookings
        customers = Booking.objects.values('customer_name', 'email', 'phone').distinct()
        
        if search:
            customers = customers.filter(
                Q(customer_name__icontains=search) |
                Q(email__icontains=search) |
                Q(phone__icontains=search)
            )
        
        customers_list = []
        for customer in customers:
            # Get customer's bookings
            bookings = Booking.objects.filter(email=customer['email'])
            total_bookings = bookings.count()
            total_spent = bookings.aggregate(total=Sum('total_amount'))['total'] or Decimal('0')
            last_booking = bookings.order_by('-booking_date').first()
            
            customers_list.append({
                'name': customer['customer_name'],
                'email': customer['email'],
                'phone': customer['phone'],
                'total_bookings': total_bookings,
                'total_spent': float(total_spent),
                'last_booking': last_booking.booking_date.strftime('%Y-%m-%d') if last_booking else None,
            })
        
        return JsonResponse({'success': True, 'customers': customers_list})
        
    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)}, status=500)

@csrf_exempt
@require_http_methods(["GET", "POST"])
def settings_api(request):
    """Get and update admin settings"""
    try:
        if request.method == 'GET':
            settings = AdminSettings.objects.all()
            settings_dict = {s.setting_key: s.setting_value for s in settings}
            return JsonResponse({'success': True, 'settings': settings_dict})
        
        elif request.method == 'POST':
            data = json.loads(request.body)
            for key, value in data.items():
                AdminSettings.objects.update_or_create(
                    setting_key=key,
                    defaults={'setting_value': str(value)}
                )
            return JsonResponse({'success': True})
            
    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)}, status=500)
    
def admin_dashboard(request):
    """Admin dashboard page"""
    return render(request, 'admin/dashboard.html')