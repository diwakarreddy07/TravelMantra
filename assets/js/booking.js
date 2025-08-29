// Booking system functionality
const tourPrices = {
    'self-guided': 500,
    'guided': 1200,
    'premium': 2500
};

const placePrices = {
    'Golkonda Fort': 100,
    'Charminar': 50,
    'Hussain Sagar Lake': 0,
    'Ramoji Film City': 800,
    'Srisailam': 300,
    'Nagarjuna Sagar': 200
};

document.addEventListener('DOMContentLoaded', function() {
    loadBookings();
    
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', createBooking);
        
        // Update price when form changes
        ['selectedPlace', 'numPeople', 'tourType'].forEach(id => {
            document.getElementById(id).addEventListener('change', updatePrice);
        });
        
        // Set minimum date to today
        document.getElementById('visitDate').min = new Date().toISOString().split('T')[0];
    }
});

function updatePrice() {
    const place = document.getElementById('selectedPlace').value;
    const numPeople = parseInt(document.getElementById('numPeople').value) || 1;
    const tourType = document.getElementById('tourType').value;
    
    if (place && tourType) {
        const basePrice = placePrices[place] || 0;
        const tourPrice = tourPrices[tourType] || 0;
        const totalPrice = (basePrice + tourPrice) * numPeople;
        
        document.getElementById('totalPrice').textContent = totalPrice;
    }
}

function createBooking(e) {
    e.preventDefault();
    
    const booking = {
        id: Date.now(),
        place: document.getElementById('selectedPlace').value,
        date: document.getElementById('visitDate').value,
        people: document.getElementById('numPeople').value,
        tourType: document.getElementById('tourType').value,
        specialReq: document.getElementById('specialReq').value,
        price: document.getElementById('totalPrice').textContent,
        status: 'confirmed',
        bookingDate: new Date().toLocaleDateString()
    };
    
    // Save booking
    const bookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
    bookings.push(booking);
    localStorage.setItem('userBookings', JSON.stringify(bookings));
    
    alert('Booking confirmed! Check your bookings below.');
    
    // Reset form and reload bookings
    document.getElementById('bookingForm').reset();
    document.getElementById('totalPrice').textContent = '0';
    loadBookings();
}

function loadBookings() {
    const bookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
    const bookingsList = document.getElementById('bookingsList');
    
    if (bookings.length === 0) {
        bookingsList.innerHTML = '<p>No bookings yet. Make your first booking!</p>';
        return;
    }
    
    bookingsList.innerHTML = bookings.map(booking => `
        <div class=\"booking-item\">
            <h4>${booking.place}</h4>
            <p><strong>Date:</strong> ${booking.date}</p>
            <p><strong>People:</strong> ${booking.people}</p>
            <p><strong>Tour:</strong> ${booking.tourType}</p>
            <p><strong>Price:</strong> ₹${booking.price}</p>
            <span class=\"booking-status status-${booking.status}\">${booking.status.toUpperCase()}</span>
            <button onclick=\"cancelBooking(${booking.id})\" style=\"float: right; background: #dc3545; color: white; border: none; padding: 0.3rem 0.8rem; border-radius: 3px; cursor: pointer;\">Cancel</button>
        </div>
    `).join('');
}

function cancelBooking(bookingId) {
    if (confirm('Are you sure you want to cancel this booking?')) {
        let bookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
        bookings = bookings.filter(booking => booking.id !== bookingId);
        localStorage.setItem('userBookings', JSON.stringify(bookings));
        loadBookings();
        alert('Booking cancelled successfully.');
    }
}