// Distance calculator functionality
const places = [
    { name: 'Golkonda Fort', distance: 0, description: 'Historic fortress with stunning architecture' },
    { name: 'Charminar', distance: 5, description: 'Iconic monument and symbol of Hyderabad' },
    { name: 'Hussain Sagar Lake', distance: 8, description: 'Beautiful lake with Buddha statue' },
    { name: 'Ramoji Film City', distance: 15, description: 'World\'s largest film studio complex' },
    { name: 'Srisailam', distance: 25, description: 'Sacred temple town with natural beauty' },
    { name: 'Nagarjuna Sagar', distance: 50, description: 'Massive dam and archaeological sites' },
    { name: 'Warangal', distance: 75, description: 'Historic city with ancient temples' },
    { name: 'Tirupati', distance: 120, description: 'Famous pilgrimage destination' }
];

function findPlaces() {
    const maxDistance = parseInt(document.getElementById('maxDistance').value);
    const placesList = document.getElementById('placesList');
    
    if (!maxDistance || maxDistance < 0) {
        alert('Please enter a valid distance');
        return;
    }
    
    // Filter places within the specified distance
    const nearbyPlaces = places.filter(place => place.distance <= maxDistance);
    
    // Clear previous results
    placesList.innerHTML = '';
    
    if (nearbyPlaces.length === 0) {
        placesList.innerHTML = '<p>No places found within ' + maxDistance + ' km</p>';
        return;
    }
    
    // Display results
    nearbyPlaces.forEach(function(place) {
        const placeCard = document.createElement('div');
        placeCard.className = 'result-card';
        placeCard.innerHTML = `
            <h4>${place.name}</h4>
            <p><strong>Distance:</strong> ${place.distance} km</p>
            <p>${place.description}</p>
        `;
        placesList.appendChild(placeCard);
    });
    
    // Show results section
    document.getElementById('results').style.display = 'block';
}