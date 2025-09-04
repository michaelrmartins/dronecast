        // Simple animation on load
        document.addEventListener('DOMContentLoaded', function() {
            const cards = document.querySelectorAll('.weather-card, .kp-index-card, .forecast-section, .sun-card');
            
            cards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 100);
            });
        });

        // Update timestamp periodically
        function updateTimestamp() {
            const timestampElement = document.querySelector('.informations-city p');
            const now = new Date();
            const minutes = Math.floor(Math.random() * 10) + 1;
            timestampElement.textContent = `Updated ${minutes} minutes ago`;
        }

        // Simulate real-time data updates (optional)
        function updateWeatherData() {
            // You can add real API calls here later
            const windSpeed = document.querySelector('.cardWindSpeed .main-value');
            const currentSpeed = parseInt(windSpeed.textContent);
            const newSpeed = Math.max(5, currentSpeed + Math.floor(Math.random() * 6) - 3);
            windSpeed.textContent = `${newSpeed} mph`;
        }

        setInterval(updateTimestamp, 60000); // Update every minute
        // setInterval(updateWeatherData, 300000); // Update weather every 5 minutes