// Rides and Rentals Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Service tab switching
    const serviceTabs = document.querySelectorAll('.service-tab');
    const serviceSections = document.querySelectorAll('.service-section');
    
    serviceTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const service = this.dataset.service;
            
            // Remove active class from all tabs and sections
            serviceTabs.forEach(t => t.classList.remove('active'));
            serviceSections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding section
            this.classList.add('active');
            document.getElementById(service + '-section').classList.add('active');
        });
    });
    
    // Trip type switching for cab booking
    const tripBtns = document.querySelectorAll('.trip-btn');
    tripBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            tripBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Set minimum dates to today
    const dateInputs = document.querySelectorAll('input[type="date"]');
    const today = new Date().toISOString().split('T')[0];
    dateInputs.forEach(input => {
        input.min = today;
    });
});

// Cab search functionality
function searchCabs() {
    const from = document.getElementById('cabFrom').value;
    const to = document.getElementById('cabTo').value;
    const date = document.getElementById('cabDate').value;
    const time = document.getElementById('cabTime').value;
    
    if (!from || !to || !date || !time) {
        alert('Please fill all fields');
        return;
    }
    
    const cabResults = document.getElementById('cabResults');
    const cabsList = document.getElementById('cabsList');
    
    // Sample cab data
    const cabs = [
        {
            type: 'Hatchback',
            name: 'Maruti Swift',
            price: 120,
            time: '5 mins',
            rating: 4.2,
            icon: 'fas fa-car'
        },
        {
            type: 'Sedan',
            name: 'Honda City',
            price: 180,
            time: '8 mins',
            rating: 4.5,
            icon: 'fas fa-car-side'
        },
        {
            type: 'SUV',
            name: 'Mahindra XUV',
            price: 250,
            time: '12 mins',
            rating: 4.3,
            icon: 'fas fa-truck'
        }
    ];
    
    cabsList.innerHTML = cabs.map(cab => `
        <div class="cab-option">
            <div class="cab-info">
                <i class="${cab.icon}"></i>
                <div>
                    <h4>${cab.name}</h4>
                    <p>${cab.type} • ${cab.time} away</p>
                    <div class="rating">
                        <i class="fas fa-star"></i> ${cab.rating}
                    </div>
                </div>
            </div>
            <div class="cab-price">
                <span>₹${cab.price}</span>
                <button class="btn-primary" onclick="bookCab('${cab.name}')">Book Now</button>
            </div>
        </div>
    `).join('');
    
    cabResults.style.display = 'block';
}

// Car rental search functionality
function searchCars() {
    const location = document.getElementById('rentalLocation').value;
    const carType = document.getElementById('carType').value;
    const startDate = document.getElementById('rentalStartDate').value;
    const endDate = document.getElementById('rentalEndDate').value;
    
    if (!location || !startDate || !endDate) {
        alert('Please fill all fields');
        return;
    }
    
    const rentalResults = document.getElementById('rentalResults');
    const carsGrid = document.getElementById('carsGrid');
    
    // Sample car rental data
    const cars = [
        {
            name: 'Maruti Swift',
            type: 'Hatchback',
            price: 1200,
            fuel: 'Petrol',
            seats: 4,
            rating: 4.2,
            image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=300&h=200&fit=crop'
        },
        {
            name: 'Honda City',
            type: 'Sedan',
            price: 1800,
            fuel: 'Petrol',
            seats: 5,
            rating: 4.5,
            image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=300&h=200&fit=crop'
        }
    ];
    
    carsGrid.innerHTML = cars.map(car => `
        <div class="car-card">
            <img src="${car.image}" alt="${car.name}">
            <div class="car-details">
                <h4>${car.name}</h4>
                <p>${car.type} • ${car.fuel} • ${car.seats} seats</p>
                <div class="car-rating">
                    <i class="fas fa-star"></i> ${car.rating}
                </div>
                <div class="car-price">
                    <span>₹${car.price}/day</span>
                    <button class="btn-primary" onclick="bookCar('${car.name}')">Book Now</button>
                </div>
            </div>
        </div>
    `).join('');
    
    rentalResults.style.display = 'block';
}

// Bike rental search functionality
function searchBikes() {
    const location = document.getElementById('bikeLocation').value;
    const bikeType = document.getElementById('bikeType').value;
    const startDate = document.getElementById('bikeStartDate').value;
    const endDate = document.getElementById('bikeEndDate').value;
    
    if (!location || !startDate || !endDate) {
        alert('Please fill all fields');
        return;
    }
    
    const bikeResults = document.getElementById('bikeResults');
    const bikesGrid = document.getElementById('bikesGrid');
    
    // Sample bike rental data
    const bikes = [
        {
            name: 'Honda Activa',
            type: 'Scooter',
            price: 300,
            mileage: '60 kmpl',
            rating: 4.3,
            image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop'
        },
        {
            name: 'Royal Enfield',
            type: 'Cruiser',
            price: 800,
            mileage: '35 kmpl',
            rating: 4.6,
            image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop'
        }
    ];
    
    bikesGrid.innerHTML = bikes.map(bike => `
        <div class="bike-card">
            <img src="${bike.image}" alt="${bike.name}">
            <div class="bike-details">
                <h4>${bike.name}</h4>
                <p>${bike.type} • ${bike.mileage}</p>
                <div class="bike-rating">
                    <i class="fas fa-star"></i> ${bike.rating}
                </div>
                <div class="bike-price">
                    <span>₹${bike.price}/day</span>
                    <button class="btn-primary" onclick="bookBike('${bike.name}')">Book Now</button>
                </div>
            </div>
        </div>
    `).join('');
    
    bikeResults.style.display = 'block';
}

// Booking functions
function bookCab(cabName) {
    alert(`Booking ${cabName} cab...`);
}

function bookCar(carName) {
    alert(`Booking ${carName} for rental...`);
}

function bookBike(bikeName) {
    alert(`Booking ${bikeName} for rental...`);
}