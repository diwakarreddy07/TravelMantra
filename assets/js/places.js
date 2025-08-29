// Places filtering functionality
document.addEventListener('DOMContentLoaded', function() {
    const distanceFilter = document.getElementById('distanceFilter');
    const distanceValue = document.getElementById('distanceValue');
    const placeCards = document.querySelectorAll('.place-card');
    
    if (distanceFilter) {
        distanceFilter.addEventListener('input', function() {
            const maxDistance = parseInt(this.value);
            distanceValue.textContent = maxDistance + ' km';
            
            placeCards.forEach(function(card) {
                const cardDistance = parseInt(card.getAttribute('data-distance'));
                
                if (cardDistance <= maxDistance) {
                    card.style.display = 'block';
                    card.style.opacity = '1';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
});