// Simple authentication system
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Simple validation (in real app, use proper authentication)
            if (email && password) {
                // Store user session
                localStorage.setItem('userLoggedIn', 'true');
                localStorage.setItem('userEmail', email);
                
                alert('Login successful!');
                window.location.href = 'index.html';
            } else {
                alert('Please fill in all fields');
            }
        });
    }
});

function showSignup() {
    alert('Signup feature coming soon!');
}

function logout() {
    localStorage.removeItem('userLoggedIn');
    localStorage.removeItem('userEmail');
    window.location.href = 'login.html';
}

// Check if user is logged in
function checkAuth() {
    return localStorage.getItem('userLoggedIn') === 'true';
}