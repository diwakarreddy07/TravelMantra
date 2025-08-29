# Travel Mantra

A comprehensive travel booking website with distance-based search functionality.

## Project Structure

```
TravelMantra/
├── index.html              # Main homepage
├── assets/
│   ├── css/
│   │   └── style.css       # Main stylesheet
│   ├── js/                 # JavaScript files
│   │   ├── script.js       # Main functionality
│   │   ├── search.js       # Search functionality
│   │   ├── auth.js         # Authentication
│   │   ├── login.js        # Login page logic
│   │   ├── places.js       # Places page logic
│   │   ├── hotels.js       # Hotels functionality
│   │   ├── rides.js        # Rides booking
│   │   ├── bookings.js     # Booking management
│   │   ├── settings.js     # Settings page
│   │   └── profile.js      # Profile management
│   └── images/             # Image assets
├── pages/                  # HTML pages
│   ├── login.html          # Authentication page
│   ├── places.html         # Places listing
│   ├── hotels.html         # Hotel booking
│   ├── rides.html          # Ride booking
│   ├── bookings.html       # Booking management
│   ├── settings.html       # User settings
│   └── profile.html        # User profile
├── database/               # Data files
│   ├── database-config.js  # Database configuration
│   ├── places.json         # Places data
│   ├── users.json          # User data
│   └── bookings.json       # Booking data
├── config/                 # Configuration files
├── docs/                   # Documentation
└── README.md               # Project documentation
```

## Features

- Distance-based place search (0-1000km)
- User authentication and session management
- Hotel and ride booking system
- Comprehensive settings and profile management
- Responsive design with MakeMyTrip-style UI
- Local storage-based data persistence

## Getting Started

1. Open `index.html` in your browser
2. Use the distance meter to search for places
3. Create an account via the login page
4. Book hotels, rides, and manage your bookings

## Technologies Used

- HTML5, CSS3, JavaScript
- Font Awesome icons
- Local Storage for data persistence
- Responsive design principles