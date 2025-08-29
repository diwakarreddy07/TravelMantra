// Advanced Search Functionality with Database-like Structure
class TravelDatabase {
    constructor() {
        this.places = [
            {
                id: 1,
                name: "Golkonda Fort",
                distance: 0,
                category: "historical",
                rating: 4.5,
                reviews: 1250,
                entryFee: 100,
                coordinates: { lat: 17.3833, lng: 78.4011 },
                description: "A magnificent fortress and former capital of the medieval sultanate of the Qutb Shahi dynasty.",
                images: [
                    "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&h=400&fit=crop",
                    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop"
                ],
                travelCost: {
                    petrol: { car: 0, bike: 0 },
                    cab: { ola: 0, uber: 0, auto: 0 }
                },
                nearbyHotels: [
                    { name: "Hotel Golkonda", price: 2500, rating: 4.2, distance: 0.5 },
                    { name: "Heritage Inn", price: 1800, rating: 4.0, distance: 1.2 }
                ],
                bestTime: "October to March",
                duration: "2-3 hours",
                facilities: ["Parking", "Guided Tours", "Cafeteria", "Restrooms"]
            },
            {
                id: 2,
                name: "Charminar",
                distance: 5,
                category: "historical",
                rating: 4.7,
                reviews: 2100,
                entryFee: 50,
                coordinates: { lat: 17.3616, lng: 78.4747 },
                description: "The iconic monument and mosque built in 1591, symbol of Hyderabad city.",
                images: [
                    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
                    "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&h=400&fit=crop"
                ],
                travelCost: {
                    petrol: { car: 45, bike: 15 },
                    cab: { ola: 120, uber: 130, auto: 80 }
                },
                nearbyHotels: [
                    { name: "Taj Falaknuma Palace", price: 15000, rating: 4.8, distance: 2.0 },
                    { name: "Hotel Sitara Grand", price: 3500, rating: 4.1, distance: 0.8 }
                ],
                bestTime: "Evening (4-7 PM)",
                duration: "1-2 hours",
                facilities: ["Street Food", "Shopping", "Photography", "Guided Tours"]
            },
            {
                id: 3,
                name: "Hussain Sagar Lake",
                distance: 8,
                category: "natural",
                rating: 4.3,
                reviews: 1800,
                entryFee: 0,
                coordinates: { lat: 17.4239, lng: 78.4738 },
                description: "A beautiful lake with a giant Buddha statue in the center, perfect for evening walks.",
                images: [
                    "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=600&h=400&fit=crop",
                    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop"
                ],
                travelCost: {
                    petrol: { car: 72, bike: 24 },
                    cab: { ola: 180, uber: 190, auto: 120 }
                },
                nearbyHotels: [
                    { name: "Novotel Hyderabad", price: 8500, rating: 4.5, distance: 1.5 },
                    { name: "Hotel Minerva Grand", price: 4200, rating: 4.0, distance: 2.0 }
                ],
                bestTime: "Evening (5-8 PM)",
                duration: "2-4 hours",
                facilities: ["Boating", "Food Courts", "Walking Track", "Photography"]
            },
            {
                id: 4,
                name: "Ramoji Film City",
                distance: 15,
                category: "adventure",
                rating: 4.6,
                reviews: 3200,
                entryFee: 800,
                coordinates: { lat: 17.2543, lng: 78.6808 },
                description: "World's largest film studio complex with amazing sets and entertainment.",
                images: [
                    "https://images.unsplash.com/photo-1489599735734-79b4169c4388?w=600&h=400&fit=crop",
                    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop"
                ],
                travelCost: {
                    petrol: { car: 135, bike: 45 },
                    cab: { ola: 350, uber: 380, auto: 250 }
                },
                nearbyHotels: [
                    { name: "Ramoji Film City Resort", price: 6500, rating: 4.3, distance: 0.0 },
                    { name: "Sitara Luxury Hotel", price: 5200, rating: 4.1, distance: 2.5 }
                ],
                bestTime: "Full Day (9 AM - 6 PM)",
                duration: "Full Day",
                facilities: ["Guided Tours", "Shows", "Restaurants", "Shopping", "Adventure Rides"]
            },
            {
                id: 5,
                name: "Srisailam",
                distance: 25,
                category: "religious",
                rating: 4.4,
                reviews: 2800,
                entryFee: 0,
                coordinates: { lat: 16.0755, lng: 78.8682 },
                description: "Sacred temple town with natural beauty and spiritual significance.",
                images: [
                    "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&h=400&fit=crop",
                    "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&h=400&fit=crop"
                ],
                travelCost: {
                    petrol: { car: 225, bike: 75 },
                    cab: { ola: 580, uber: 620, auto: 400 }
                },
                nearbyHotels: [
                    { name: "Srisailam Temple Lodge", price: 2200, rating: 3.8, distance: 0.5 },
                    { name: "Haritha Hotel", price: 3500, rating: 4.0, distance: 1.0 }
                ],
                bestTime: "Early Morning (5-9 AM)",
                duration: "Half Day",
                facilities: ["Temple", "Ropeway", "Boating", "Forest Safari"]
            },
            {
                id: 6,
                name: "Nagarjuna Sagar",
                distance: 50,
                category: "natural",
                rating: 4.2,
                reviews: 1600,
                entryFee: 200,
                coordinates: { lat: 16.5804, lng: 79.3428 },
                description: "Massive dam and archaeological sites with scenic beauty.",
                images: [
                    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
                    "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=600&h=400&fit=crop"
                ],
                travelCost: {
                    petrol: { car: 450, bike: 150 },
                    cab: { ola: 1200, uber: 1300, auto: 800 }
                },
                nearbyHotels: [
                    { name: "Vijay Vihar Resort", price: 4500, rating: 4.1, distance: 3.0 },
                    { name: "Nagarjuna Resort", price: 3800, rating: 3.9, distance: 5.0 }
                ],
                bestTime: "Morning (6-11 AM)",
                duration: "Full Day",
                facilities: ["Dam View", "Boating", "Museum", "Archaeological Sites"]
            }
        ];
        
        this.fuelPrices = {
            petrol: 105, // per liter
            diesel: 95   // per liter
        };
        
        this.vehicleMileage = {
            car: 15,     // km per liter
            bike: 45     // km per liter
        };
    }
    
    searchByDistance(minDistance, maxDistance, filters = {}) {
        let results = this.places.filter(place => 
            place.distance >= minDistance && place.distance <= maxDistance
        );
        
        // Apply category filter
        if (filters.category && filters.category !== 'all') {
            results = results.filter(place => place.category === filters.category);
        }
        
        // Apply budget filter
        if (filters.budget && filters.budget !== 'all') {
            results = results.filter(place => {
                const totalCost = this.calculateTotalCost(place);
                switch (filters.budget) {
                    case 'low': return totalCost <= 500;
                    case 'medium': return totalCost > 500 && totalCost <= 2000;
                    case 'high': return totalCost > 2000 && totalCost <= 5000;
                    case 'luxury': return totalCost > 5000;
                    default: return true;
                }
            });
        }
        
        return results;
    }
    
    calculateTotalCost(place, vehicleType = 'car') {
        const fuelCost = this.calculateFuelCost(place.distance, vehicleType);
        return place.entryFee + fuelCost;
    }
    
    calculateFuelCost(distance, vehicleType) {
        const roundTripDistance = distance * 2;
        const mileage = this.vehicleMileage[vehicleType];
        const fuelNeeded = roundTripDistance / mileage;
        return Math.round(fuelNeeded * this.fuelPrices.petrol);
    }
    
    getPlaceById(id) {
        return this.places.find(place => place.id === id);
    }
}

// Initialize database
const travelDB = new TravelDatabase();

// Search functionality
function searchPlaces() {
    const minDistance = parseInt(document.getElementById('minDistance').value) || 0;
    const maxDistance = parseInt(document.getElementById('maxDistance').value) || 1000;
    const placeType = document.getElementById('placeType').value;
    const budgetRange = document.getElementById('budgetRange').value;
    
    const filters = {
        category: placeType,
        budget: budgetRange
    };
    
    const results = travelDB.searchByDistance(minDistance, maxDistance, filters);
    displaySearchResults(results);
}

function displaySearchResults(places) {
    const resultsSection = document.getElementById('searchResults');
    const placesGrid = document.getElementById('placesGrid');
    
    // Clear previous results
    placesGrid.innerHTML = '';
    
    if (places.length === 0) {
        placesGrid.innerHTML = '<div class=\"no-results\"><h3>No places found in your criteria</h3><p>Try adjusting your filters</p></div>';
    } else {
        placesGrid.innerHTML = places.map(place => createPlaceCard(place)).join('');
    }
    
    // Show results section with proper visibility
    resultsSection.style.display = 'block';
    resultsSection.style.visibility = 'visible';
    resultsSection.style.opacity = '1';
    resultsSection.style.zIndex = '100';
    
    // Add animation class
    resultsSection.classList.add('fade-in', 'visible');
    
    // Smooth scroll to results with proper offset
    setTimeout(() => {
        const navHeight = document.querySelector('.top-nav').offsetHeight;
        const offset = navHeight + 20;
        const elementPosition = resultsSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }, 200);
}

function createPlaceCard(place) {
    const totalCost = travelDB.calculateTotalCost(place);
    const fuelCost = travelDB.calculateFuelCost(place.distance, 'car');
    
    return `
        <div class=\"place-card\" onclick=\"openPlaceDetails(${place.id})\" data-aos=\"fade-up\">
            <div class=\"place-image\">
                <img src=\"${place.images[0]}\" alt=\"${place.name}\" loading=\"lazy\">
                <div class=\"place-badge\">${place.category}</div>
                <div class=\"place-rating\">
                    <i class=\"fas fa-star\"></i>
                    <span>${place.rating}</span>
                    <small>(${place.reviews})</small>
                </div>
            </div>
            
            <div class=\"place-content\">
                <h3 class=\"place-title\">${place.name}</h3>
                <p class=\"place-description\">${place.description}</p>
                
                <div class=\"place-stats\">
                    <div class=\"stat-item\">
                        <i class=\"fas fa-map-marker-alt\"></i>
                        <span>${place.distance} km away</span>
                    </div>
                    <div class=\"stat-item\">
                        <i class=\"fas fa-clock\"></i>
                        <span>${place.duration}</span>
                    </div>
                    <div class=\"stat-item\">
                        <i class=\"fas fa-rupee-sign\"></i>
                        <span>₹${place.entryFee} entry</span>
                    </div>
                </div>
                
                <div class=\"cost-breakdown\">
                    <div class=\"cost-item\">
                        <span>Entry Fee:</span>
                        <span>₹${place.entryFee}</span>
                    </div>
                    <div class=\"cost-item\">
                        <span>Fuel Cost (Car):</span>
                        <span>₹${fuelCost}</span>
                    </div>
                    <div class=\"cost-total\">
                        <span>Total Cost:</span>
                        <span>₹${totalCost}</span>
                    </div>
                </div>
                
                <div class=\"place-actions\">
                    <button class=\"btn-primary\" onclick=\"event.stopPropagation(); bookPlace(${place.id})\">
                        <i class=\"fas fa-calendar-plus\"></i> Book Now
                    </button>
                    <button class=\"btn-secondary\" onclick=\"event.stopPropagation(); viewHotels(${place.id})\">
                        <i class=\"fas fa-hotel\"></i> Hotels
                    </button>
                    <button class=\"btn-secondary\" onclick=\"event.stopPropagation(); bookRide(${place.id})\">
                        <i class=\"fas fa-car\"></i> Ride
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Tab switching functionality
document.addEventListener('DOMContentLoaded', function() {
    // Search tabs
    const searchTabs = document.querySelectorAll('.search-tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    searchTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.dataset.tab;
            
            // Remove active class from all tabs and contents
            searchTabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            this.classList.add('active');
            document.getElementById(targetTab + '-tab').classList.add('active');
        });
    });
    
    // Distance slider sync
    const distanceSlider = document.getElementById('distanceSlider');
    const maxDistanceInput = document.getElementById('maxDistance');
    
    if (distanceSlider && maxDistanceInput) {
        distanceSlider.addEventListener('input', function() {
            maxDistanceInput.value = this.value;
        });
        
        maxDistanceInput.addEventListener('input', function() {
            distanceSlider.value = this.value;
        });
    }
    
    // Auto-detect location
    const detectLocationBtn = document.querySelector('.detect-location');
    if (detectLocationBtn) {
        detectLocationBtn.addEventListener('click', function() {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(function(position) {
                    // In a real app, you'd reverse geocode these coordinates
                    document.getElementById('fromLocation').value = 'Current Location Detected';
                }, function() {
                    alert('Unable to detect location. Please enter manually.');
                });
            } else {
                alert('Geolocation is not supported by this browser.');
            }
        });
    }
    
    // Category selection
    const categoryItems = document.querySelectorAll('.category-item');
    categoryItems.forEach(item => {
        item.addEventListener('click', function() {
            const category = this.dataset.category;
            const results = travelDB.places.filter(place => place.category === category);
            displaySearchResults(results);
        });
    });
});

// Placeholder functions for advanced features
function openPlaceDetails(placeId) {
    const place = travelDB.getPlaceById(placeId);
    // This would open a detailed modal or navigate to a details page
    console.log('Opening details for:', place.name);
    // For now, we'll create a simple alert with details
    alert(`${place.name}\\n\\nRating: ${place.rating}/5 (${place.reviews} reviews)\\nDistance: ${place.distance} km\\nEntry Fee: ₹${place.entryFee}\\nBest Time: ${place.bestTime}\\n\\n${place.description}`);
}

function bookPlace(placeId) {
    const place = travelDB.getPlaceById(placeId);
    // Redirect to booking page with place details
    window.location.href = `booking.html?place=${place.id}`;
}

function viewHotels(placeId) {
    const place = travelDB.getPlaceById(placeId);
    // Show hotels modal or redirect to hotels page
    let hotelsList = place.nearbyHotels.map(hotel => 
        `${hotel.name} - ₹${hotel.price}/night (${hotel.rating}★) - ${hotel.distance}km away`
    ).join('\\n');
    alert(`Hotels near ${place.name}:\\n\\n${hotelsList}`);
}

function bookRide(placeId) {
    const place = travelDB.getPlaceById(placeId);
    // Show ride booking options
    const rideCosts = place.travelCost.cab;
    let rideOptions = `Ride options to ${place.name}:\\n\\n`;
    rideOptions += `Ola: ₹${rideCosts.ola}\\n`;
    rideOptions += `Uber: ₹${rideCosts.uber}\\n`;
    rideOptions += `Auto: ₹${rideCosts.auto}`;
    alert(rideOptions);
}