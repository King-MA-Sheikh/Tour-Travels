<div align="center">

# 🌌 NEBULA VOYAGE
### Tour & Travel Booking Platform

<br/>

![Django](https://img.shields.io/badge/Django-6.0.3-092E20?style=for-the-badge&logo=django&logoColor=white)
![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-Frontend-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Styling-1572B6?style=for-the-badge&logo=css3&logoColor=white)

<br/>

> *A full-stack tour booking platform built with Django & PostgreSQL — featuring a dark-themed UI, multi-step booking flow, admin dashboard, email confirmations, and a complete REST API for managing trips across India.*

<br/>

[✨ Features](#-features) • [🗺️ Tours](#️-available-tours) • [🏗️ Architecture](#️-architecture) • [🚀 Getting Started](#-getting-started) • [🔌 API Reference](#-api-reference) • [📁 Project Structure](#-project-structure)

</div>

---

## ✨ Features

### 🌐 Public Website
| Feature | Description |
|---|---|
| 🏠 **Home Page** | Dark hero banner with counters, featured destinations & testimonials |
| 🗺️ **Destinations** | Browse all available Indian tour packages |
| 🧭 **Expeditions** | Detailed expedition plans and itineraries |
| 🖼️ **Gallery** | Photo gallery of tours and destinations |
| 📞 **Contact** | Enquiry form with direct support contact |
| 📋 **Book** | Multi-step booking wizard with live price calculation |

### 📝 Booking System
| Feature | Description |
|---|---|
| 🧑‍🤝‍🧑 **Traveler Management** | Support for adults, children & infants |
| 🏨 **Accommodation Options** | 4 tiers from 3-star Standard to Luxury Suite |
| 🍽️ **Meal Plans** | Breakfast Only, Half Board & Full Board |
| 💳 **Payment Methods** | Card, UPI/QR, Net Banking & Digital Wallet |
| 🪪 **KYC Verification** | Aadhar number validation + photo upload |
| 🆘 **Emergency Contact** | Collects emergency contact details per booking |
| 📧 **Email Confirmation** | Auto HTML email sent on successful booking |
| 🔖 **PDF Receipt** | Booking confirmation PDF (e.g. *Nebula Voyage.pdf*) |
| 🆔 **Unique Booking ID** | Auto-generated IDs like `NV1716543210AB12` |

### 🛡️ Admin Dashboard
| Feature | Description |
|---|---|
| 📊 **Live Stats** | Total bookings, revenue, traveler counts & trends |
| 📈 **Booking Trends** | Chart of bookings over time |
| 🔥 **Popular Tours** | Most-booked tours analytics |
| 🗂️ **Booking Management** | View, filter, update & delete bookings |
| 👥 **Customer Management** | All customers with full booking history |
| 📤 **CSV Export** | Export all bookings to a spreadsheet |
| ⚙️ **Settings Panel** | Configure discounts, cancellation policy & contact info |
| 📋 **Activity Logs** | Audit trail of all booking changes |
| 💌 **Newsletter** | Manage email subscriber list |

---

## 🗺️ Available Tours

| Tour | 📍 Location | ⏱️ Duration | 💰 Base Price |
|---|---|---|---|
| 🏔️ **Himalayan Stargaze** | Ladakh, India | 7 days / 6 nights | ₹58,990 |
| 🌴 **Kerala Backwaters** | Alleppey, India | 5 days / 4 nights | ₹32,500 |
| 🏰 **Rajasthan Royals** | Jaisalmer, India | 6 days / 5 nights | ₹45,990 |
| 🏖️ **Goa Beach Escape** | Goa, India | 4 days / 3 nights | ₹28,990 |

### 🏨 Accommodation Add-ons
| Type | Extra Cost |
|---|---|
| Standard (3-star) | Included |
| Deluxe (4-star) | +₹8,000 |
| Premium (5-star) | +₹15,000 |
| Luxury Suite | +₹30,000 |

### 🍽️ Meal Plan Add-ons
| Plan | Extra Cost |
|---|---|
| Breakfast Only | Included |
| Half Board (Breakfast + Dinner) | +₹6,000 |
| Full Board (All Meals) | +₹8,000 |

---

## 🏗️ Architecture

```
Tour-Travels/
├── 🔧  TourTravel/          → Django Project Config (settings, URLs, WSGI/ASGI)
├── 🗄️  database/            → Core Django App (models, views, API, admin)
├── 🎨  templates/           → Django HTML Templates
├── 🖼️  static/              → CSS, JS & assets per page
└── 📁  media/               → Uploaded files & PDF confirmations
```

```
                ┌──────────────────────────────────┐
                │       Browser / Client            │
                │  (HTML + CSS + Vanilla JS)         │
                └──────────────┬───────────────────┘
                               │  HTTP
                               ▼
                ┌──────────────────────────────────┐
                │     Django 6 Application          │
                │   • Template rendering            │
                │   • REST API endpoints            │
                │   • Session & CSRF middleware     │
                │   • Email via SMTP (Gmail)        │
                └──────────────┬───────────────────┘
                               │  Django ORM
                               ▼
                ┌──────────────────────────────────┐
                │     PostgreSQL Database           │
                │       (tourtravel)                │
                └──────────────────────────────────┘
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| 🐍 **Backend** | Django 6.0.3 | Web framework & ORM |
| 🗄️ **Database** | PostgreSQL | Relational data storage |
| 🔌 **REST API** | Django REST Framework | Serializers & API views |
| 🌐 **CORS** | django-cors-headers | Cross-origin request handling |
| 🎨 **Frontend** | HTML5, CSS3, Vanilla JS | Page templates & interactivity |
| ✒️ **Fonts** | Google Fonts (Inter, Space Grotesk) | Typography |
| 🎯 **Icons** | Font Awesome 6 | UI icons |
| 📧 **Email** | Django SMTP (Gmail) | Booking confirmation emails |
| 📄 **PDF** | Media file generation | Booking receipts |

---

## 📁 Project Structure

```
Tour-Travels/
│
├── 🔧 TourTravel/                    # Django project config
│   ├── settings.py                   # DB, email, static & CSRF config
│   ├── urls.py                       # Root URL dispatcher
│   ├── asgi.py                       # ASGI entry point
│   └── wsgi.py                       # WSGI entry point
│
├── 🗄️ database/                      # Main Django application
│   ├── models.py                     # 9 database models
│   ├── views.py                      # Page views + all API endpoints
│   ├── urls.py                       # URL routing (pages + API)
│   ├── admin.py                      # Django admin configuration
│   ├── serializers.py                # DRF serializers (Booking, Trip)
│   ├── utils.py                      # Email confirmation helper
│   ├── populate_data.py              # Seed script for initial data
│   └── migrations/                   # Database migrations
│
├── 🎨 templates/                     # Django HTML templates
│   ├── home.html                     # Landing page
│   ├── destination.html              # Tour destinations
│   ├── expeditions.html              # Expedition details
│   ├── gallery.html                  # Photo gallery
│   ├── contact.html                  # Contact page
│   ├── book.html                     # Multi-step booking form
│   ├── header.html                   # Shared navigation header
│   ├── footer.html                   # Shared footer
│   ├── email/
│   │   └── booking_confirmation.html # HTML email template
│   └── admin/
│       ├── dashboard.html            # Admin analytics dashboard
│       └── booking.html              # Booking management table
│
├── 🖼️ static/                        # Per-page CSS + JS
│   ├── home.css / home.js
│   ├── book.css / book.js            # Booking wizard logic + pricing
│   ├── destination.css / destination.js
│   ├── expeditions.css / expeditions.js
│   ├── gallery.css / gallery.js
│   ├── contact.css / contact.js
│   └── icon.png
│
├── 📁 media/                         # User uploads & generated files
│   └── Tour Confirmation - Nebula Voyage.pdf
│
└── manage.py                         # Django management CLI
```

---

## 🗄️ Database Models

| Model | Description |
|---|---|
| 🌍 `Trip` | Tour packages with location, price & duration |
| 🏨 `Accommodation` | Hotel tier options with add-on pricing |
| 🍽️ `MealPlan` | Meal plan options with add-on pricing |
| 💳 `PaymentMethod` | Supported payment types |
| 📋 `Booking` | Core booking record with full traveler & payment details |
| 📝 `BookingLog` | Audit trail of all actions on a booking |
| 💌 `Notification` | Email/SMS notifications sent to customers |
| ⚙️ `AdminSettings` | Configurable platform settings (discounts, policy) |
| 📬 `NewsletterSubscriber` | Email newsletter subscriber list |

---

## 🔌 API Reference

### 📋 Bookings
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/save-booking/` | Create a new booking |
| `GET` | `/api/get-all-bookings/` | List all bookings |
| `GET` | `/api/get-booking/<booking_id>/` | Get a single booking |
| `PUT` | `/api/update-booking/<booking_id>/` | Update a booking |
| `DELETE` | `/api/delete-booking/<booking_id>/` | Delete a booking |
| `GET` | `/api/export-bookings/` | Export all bookings as CSV |

### 📊 Admin Analytics
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/dashboard-stats/` | Revenue, totals & summary stats |
| `GET` | `/api/booking-trend/` | Time-series booking trend data |
| `GET` | `/api/popular-tours/` | Most-booked tours ranking |
| `GET` | `/api/recent-bookings/` | Latest bookings feed |

### 🔧 Resource Management
| Method | Endpoint | Description |
|---|---|---|
| `GET/POST` | `/api/tours/` | List or create tours |
| `GET/PUT/DELETE` | `/api/tours/<id>/` | Manage a specific tour |
| `GET/POST` | `/api/accommodations/` | Accommodation CRUD |
| `GET/POST` | `/api/mealplans/` | Meal plan CRUD |
| `GET` | `/api/customers/` | List all customers |
| `GET/POST` | `/api/settings/` | Platform settings |

---

## 🚀 Getting Started

### ✅ Prerequisites

- **Python** 3.10+
- **PostgreSQL** 13+
- **pip** (Python package manager)
- A **Gmail account** with an App Password enabled (for email notifications)

---

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/King-MA-Sheikh/Tour-Travels.git
cd Tour-Travels
```

---

### 2️⃣ Create & Activate a Virtual Environment

```bash
# Create
python -m venv venv

# Activate on Linux/macOS
source venv/bin/activate

# Activate on Windows
venv\Scripts\activate
```

---

### 3️⃣ Install Dependencies

```bash
pip install django djangorestframework django-cors-headers psycopg2-binary
```

---

### 4️⃣ Configure PostgreSQL

Create the database:

```sql
CREATE DATABASE tourtravel;
```

Update `TourTravel/settings.py`:

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'tourtravel',
        'USER': 'postgres',        # your PostgreSQL username
        'PASSWORD': 'your_pass',   # your PostgreSQL password
        'HOST': 'localhost',
        'PORT': '5432',
    }
}
```

---

### 5️⃣ Configure Email (Optional)

Update the email block in `settings.py` to enable booking confirmations:

```python
EMAIL_HOST_USER     = 'your-gmail@gmail.com'
EMAIL_HOST_PASSWORD = 'your-app-password'   # Gmail App Password
DEFAULT_FROM_EMAIL  = 'Nebula Voyage <noreply@nebulavoyage.com>'
```

> 💡 Generate a Gmail App Password at: **Google Account → Security → App Passwords**

---

### 6️⃣ Run Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

---

### 7️⃣ Populate Initial Data

Seed tours, accommodations, meal plans & payment methods:

```bash
python manage.py shell -c "from database.populate_data import populate_initial_data; populate_initial_data()"
```

---

### 8️⃣ Create a Superuser

```bash
python manage.py createsuperuser
```

---

### 9️⃣ Run the Development Server

```bash
python manage.py runserver
```

🌐 Open your browser: **`http://127.0.0.1:8000`**

---

## 🔗 Available URLs

| URL | Page |
|---|---|
| `http://127.0.0.1:8000/` | 🏠 Home |
| `http://127.0.0.1:8000/destination/` | 🗺️ Destinations |
| `http://127.0.0.1:8000/expeditions/` | 🧭 Expeditions |
| `http://127.0.0.1:8000/gallery/` | 🖼️ Gallery |
| `http://127.0.0.1:8000/contact/` | 📞 Contact |
| `http://127.0.0.1:8000/book/` | 📋 Book a Tour |
| `http://127.0.0.1:8000/admin-dashboard/` | 📊 Admin Analytics |
| `http://127.0.0.1:8000/booking-admin/` | 🗂️ Booking Management |
| `http://127.0.0.1:8000/admin/` | 🔑 Django Admin |

---

## ⚙️ Environment Variables

For production, extract sensitive values from `settings.py` into a `.env` file:

```env
SECRET_KEY=your-django-secret-key
DB_NAME=tourtravel
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your-app-password
```

> 📦 Use `python-decouple` or `django-environ` to load `.env` values automatically.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! 🎉

```bash
# 1. Fork the repository
# 2. Create a feature branch
git checkout -b feature/your-feature-name

# 3. Commit your changes
git commit -m "feat: describe your change"

# 4. Push and open a Pull Request
git push origin feature/your-feature-name
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

### ⭐ Star this repo if you found it useful!

*Built with 🌌 and ☕ by [King MA Sheikh](https://github.com/King-MA-Sheikh)*

</div>
