from django.core.mail import send_mail
from django.conf import settings
from django.template.loader import render_to_string
from django.utils.html import strip_tags
import smtplib

def send_booking_confirmation_email(booking):
    """Send booking confirmation email to customer"""
    subject = f'Booking Confirmation - {booking.booking_id} | Nebula Voyage'
    
    # HTML email content
    html_message = render_to_string('email/booking_confirmation.html', {
        'booking': booking,
        'customer_name': booking.customer_name,
        'trip_name': booking.trip.name,
        'travel_date': booking.travel_date,
        'total_amount': booking.total_amount,
        'booking_id': booking.booking_id,
    })
    
    plain_message = strip_tags(html_message)
    from_email = settings.DEFAULT_FROM_EMAIL
    to_email = booking.email
    
    try:
        send_mail(
            subject,
            plain_message,
            from_email,
            [to_email],
            html_message=html_message,
            fail_silently=False,
        )
        return True
    except Exception as e:
        print(f"Failed to send email: {e}")
        return False

def generate_booking_pdf(booking):
    """Generate PDF receipt for booking (optional)"""
    # You can implement PDF generation using reportlab or weasyprint
    pass