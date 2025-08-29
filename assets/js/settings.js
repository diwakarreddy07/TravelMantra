// Settings Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Settings menu navigation
    const menuItems = document.querySelectorAll('.settings-menu-item');
    const sections = document.querySelectorAll('.settings-section');

    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const targetSection = this.getAttribute('data-section');
            
            // Remove active class from all menu items and sections
            menuItems.forEach(menu => menu.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));
            
            // Add active class to clicked menu item and corresponding section
            this.classList.add('active');
            document.getElementById(targetSection + '-section').classList.add('active');
        });
    });

    // Load user data from localStorage
    loadUserData();

    // Profile form handling
    const profileForm = document.querySelector('.profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveProfileData();
        });
    }

    // Toggle switches for notifications
    const toggleSwitches = document.querySelectorAll('.toggle-switch input');
    toggleSwitches.forEach(toggle => {
        toggle.addEventListener('change', function() {
            saveNotificationSettings();
        });
    });

    // Preference selectors
    const preferenceSelects = document.querySelectorAll('#preferences-section select');
    preferenceSelects.forEach(select => {
        select.addEventListener('change', function() {
            savePreferences();
        });
    });

    // Checkbox preferences
    const checkboxes = document.querySelectorAll('#preferences-section input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            savePreferences();
        });
    });
});

// Load user data from localStorage
function loadUserData() {
    const userData = JSON.parse(localStorage.getItem('currentUser')) || {};
    
    // Load profile data
    if (userData.firstName) document.getElementById('profileFirstName').value = userData.firstName;
    if (userData.lastName) document.getElementById('profileLastName').value = userData.lastName;
    if (userData.email) document.getElementById('profileEmail').value = userData.email;
    if (userData.phone) document.getElementById('profilePhone').value = userData.phone;
    if (userData.location) document.getElementById('profileLocation').value = userData.location;

    // Load preferences
    const preferences = JSON.parse(localStorage.getItem('userPreferences')) || {};
    if (preferences.language) document.getElementById('languageSelect').value = preferences.language;
    if (preferences.currency) document.getElementById('currencySelect').value = preferences.currency;
    if (preferences.travelDistance) document.getElementById('travelDistance').value = preferences.travelDistance;

    // Load place type preferences
    if (preferences.placeTypes) {
        preferences.placeTypes.forEach(type => {
            const checkbox = document.querySelector(`input[value="${type}"]`);
            if (checkbox) checkbox.checked = true;
        });
    }

    // Load notification settings
    const notifications = JSON.parse(localStorage.getItem('notificationSettings')) || {};
    const toggles = document.querySelectorAll('.toggle-switch input');
    toggles.forEach((toggle, index) => {
        if (notifications[`setting${index}`] !== undefined) {
            toggle.checked = notifications[`setting${index}`];
        }
    });
}

// Save profile data
function saveProfileData() {
    const profileData = {
        firstName: document.getElementById('profileFirstName').value,
        lastName: document.getElementById('profileLastName').value,
        email: document.getElementById('profileEmail').value,
        phone: document.getElementById('profilePhone').value,
        location: document.getElementById('profileLocation').value
    };

    // Update current user data
    let currentUser = JSON.parse(localStorage.getItem('currentUser')) || {};
    Object.assign(currentUser, profileData);
    localStorage.setItem('currentUser', JSON.stringify(currentUser));

    // Update user in users array
    let users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(user => user.email === currentUser.email);
    if (userIndex !== -1) {
        Object.assign(users[userIndex], profileData);
        localStorage.setItem('users', JSON.stringify(users));
    }

    showNotification('Profile updated successfully!', 'success');
}

// Save preferences
function savePreferences() {
    const preferences = {
        language: document.getElementById('languageSelect').value,
        currency: document.getElementById('currencySelect').value,
        travelDistance: document.getElementById('travelDistance').value,
        placeTypes: []
    };

    // Get selected place types
    const checkboxes = document.querySelectorAll('#preferences-section input[type="checkbox"]:checked');
    checkboxes.forEach(checkbox => {
        preferences.placeTypes.push(checkbox.value);
    });

    localStorage.setItem('userPreferences', JSON.stringify(preferences));
    showNotification('Preferences saved successfully!', 'success');
}

// Save notification settings
function saveNotificationSettings() {
    const settings = {};
    const toggles = document.querySelectorAll('.toggle-switch input');
    
    toggles.forEach((toggle, index) => {
        settings[`setting${index}`] = toggle.checked;
    });

    localStorage.setItem('notificationSettings', JSON.stringify(settings));
    showNotification('Notification settings updated!', 'success');
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;

    // Add to page
    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Reset form
function resetProfileForm() {
    document.querySelector('.profile-form').reset();
    loadUserData();
    showNotification('Form reset to saved values', 'info');
}

// Photo upload simulation
document.addEventListener('click', function(e) {
    if (e.target.closest('.photo-actions .btn-secondary')) {
        // Simulate photo upload
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = function(event) {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    document.getElementById('profileImage').src = e.target.result;
                    showNotification('Profile photo updated!', 'success');
                };
                reader.readAsDataURL(file);
            }
        };
        input.click();
    }
    
    if (e.target.closest('.photo-actions .btn-danger')) {
        // Reset to default photo
        document.getElementById('profileImage').src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=face';
        showNotification('Profile photo removed', 'info');
    }
});