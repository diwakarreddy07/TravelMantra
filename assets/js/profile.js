// Profile management functionality
document.addEventListener('DOMContentLoaded', function() {
    loadProfile();
    
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', saveProfile);
    }
});

function loadProfile() {
    // Load user email from login
    const userEmail = localStorage.getItem('userEmail');
    if (userEmail) {
        document.getElementById('email').value = userEmail;
    }
    
    // Load saved profile data
    const profileData = JSON.parse(localStorage.getItem('profileData') || '{}');
    
    if (profileData.fullName) {
        document.getElementById('fullName').value = profileData.fullName;
    }
    if (profileData.phone) {
        document.getElementById('phone').value = profileData.phone;
    }
    if (profileData.travelDistance) {
        document.getElementById('travelDistance').value = profileData.travelDistance;
    }
    
    // Load travel statistics
    updateTravelStats();
}

function saveProfile(e) {
    e.preventDefault();
    
    const profileData = {
        fullName: document.getElementById('fullName').value,
        phone: document.getElementById('phone').value,
        travelDistance: document.getElementById('travelDistance').value
    };
    
    localStorage.setItem('profileData', JSON.stringify(profileData));
    alert('Profile saved successfully!');
}

function changeProfilePic() {
    const newPicUrl = prompt('Enter new profile picture URL:');
    if (newPicUrl) {
        document.getElementById('profilePic').src = newPicUrl;
        localStorage.setItem('profilePicUrl', newPicUrl);
    }
}

function updateTravelStats() {
    const bookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
    
    document.getElementById('placesVisited').textContent = new Set(bookings.map(b => b.place)).size;
    document.getElementById('totalBookings').textContent = bookings.length;
    
    if (bookings.length > 0) {
        const placeCounts = {};
        bookings.forEach(booking => {
            placeCounts[booking.place] = (placeCounts[booking.place] || 0) + 1;
        });
        
        const favorite = Object.keys(placeCounts).reduce((a, b) => 
            placeCounts[a] > placeCounts[b] ? a : b
        );
        
        document.getElementById('favoritePlace').textContent = favorite;
    }
}