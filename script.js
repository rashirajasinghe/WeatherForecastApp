// Weather Forecast App JavaScript
class WeatherApp {
    constructor() {
        this.apiKey = 'YOUR_API_KEY_HERE'; // Replace with your OpenWeatherMap API key
        this.baseURL = 'https://api.openweathermap.org/data/2.5';
        this.initializeApp();
    }

    initializeApp() {
        this.bindEvents();
        this.hideAllSections();
    }

    bindEvents() {
        // Search button click event
        document.getElementById('searchBtn').addEventListener('click', () => {
            this.searchWeather();
        });

        // Enter key press in input field
        document.getElementById('cityInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchWeather();
            }
        });

        // Location buttons click events
        document.querySelectorAll('.location-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const city = e.target.getAttribute('data-city');
                document.getElementById('cityInput').value = city;
                this.searchWeather();
            });
        });
    }

    hideAllSections() {
        document.getElementById('loading').classList.remove('show');
        document.getElementById('error').classList.remove('show');
        document.getElementById('weatherContainer').classList.remove('show');
    }

    showLoading() {
        this.hideAllSections();
        document.getElementById('loading').classList.add('show');
    }

    showError(message) {
        this.hideAllSections();
        document.getElementById('errorMessage').textContent = message;
        document.getElementById('error').classList.add('show');
    }

    showWeather() {
        this.hideAllSections();
        document.getElementById('weatherContainer').classList.add('show');
    }

    async searchWeather() {
        const cityInput = document.getElementById('cityInput');
        const city = cityInput.value.trim();

        if (!city) {
            this.showError('Please enter a city name');
            return;
        }

        this.showLoading();

        try {
            // Fetch current weather and forecast data
            const [currentWeather, forecast] = await Promise.all([
                this.fetchCurrentWeather(city),
                this.fetchForecast(city)
            ]);

            this.displayCurrentWeather(currentWeather);
            this.displayForecast(forecast);
            this.showWeather();

        } catch (error) {
            console.error('Error fetching weather data:', error);
            this.showError('Failed to fetch weather data. Please check your internet connection and try again.');
        }
    }

    async fetchCurrentWeather(city) {
        const url = `${this.baseURL}/weather?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found');
            } else if (response.status === 401) {
                throw new Error('Invalid API key');
            } else {
                throw new Error('Failed to fetch weather data');
            }
        }

        return await response.json();
    }

    async fetchForecast(city) {
        const url = `${this.baseURL}/forecast?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error('Failed to fetch forecast data');
        }

        return await response.json();
    }

    displayCurrentWeather(data) {
        // Update city name
        document.getElementById('cityName').textContent = `${data.name}, ${data.sys.country}`;
        
        // Update temperature
        document.getElementById('currentTemp').textContent = `${Math.round(data.main.temp)}°C`;
        
        // Update weather description
        document.getElementById('weatherDescription').textContent = data.weather[0].description;
        
        // Update weather icon
        this.updateWeatherIcon('weatherIcon', data.weather[0].icon);
        
        // Update weather details
        document.getElementById('feelsLike').textContent = `${Math.round(data.main.feels_like)}°C`;
        document.getElementById('humidity').textContent = `${data.main.humidity}%`;
        document.getElementById('windSpeed').textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;
        document.getElementById('visibility').textContent = `${(data.visibility / 1000).toFixed(1)} km`;
    }

    displayForecast(data) {
        const forecastList = document.getElementById('forecastList');
        forecastList.innerHTML = '';

        // Group forecast by day and get one entry per day
        const dailyForecasts = this.groupForecastByDay(data.list);
        
        // Display 5-day forecast
        dailyForecasts.slice(0, 5).forEach(forecast => {
            const forecastItem = this.createForecastItem(forecast);
            forecastList.appendChild(forecastItem);
        });
    }

    groupForecastByDay(forecastList) {
        const dailyForecasts = {};
        
        forecastList.forEach(item => {
            const date = new Date(item.dt * 1000);
            const dayKey = date.toDateString();
            
            if (!dailyForecasts[dayKey]) {
                dailyForecasts[dayKey] = item;
            }
        });
        
        return Object.values(dailyForecasts);
    }

    createForecastItem(forecast) {
        const item = document.createElement('div');
        item.className = 'forecast-item';
        
        const date = new Date(forecast.dt * 1000);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        const monthDay = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        
        item.innerHTML = `
            <div class="forecast-date">${dayName}, ${monthDay}</div>
            <div class="forecast-icon">
                <i class="${this.getWeatherIconClass(forecast.weather[0].icon)}"></i>
            </div>
            <div class="forecast-temp">${Math.round(forecast.main.temp)}°C</div>
            <div class="forecast-desc">${forecast.weather[0].description}</div>
        `;
        
        return item;
    }

    updateWeatherIcon(elementId, iconCode) {
        const iconElement = document.getElementById(elementId);
        iconElement.className = this.getWeatherIconClass(iconCode);
    }

    getWeatherIconClass(iconCode) {
        const iconMap = {
            '01d': 'fas fa-sun',
            '01n': 'fas fa-moon',
            '02d': 'fas fa-cloud-sun',
            '02n': 'fas fa-cloud-moon',
            '03d': 'fas fa-cloud',
            '03n': 'fas fa-cloud',
            '04d': 'fas fa-cloud',
            '04n': 'fas fa-cloud',
            '09d': 'fas fa-cloud-rain',
            '09n': 'fas fa-cloud-rain',
            '10d': 'fas fa-cloud-sun-rain',
            '10n': 'fas fa-cloud-moon-rain',
            '11d': 'fas fa-bolt',
            '11n': 'fas fa-bolt',
            '13d': 'fas fa-snowflake',
            '13n': 'fas fa-snowflake',
            '50d': 'fas fa-smog',
            '50n': 'fas fa-smog'
        };
        
        return iconMap[iconCode] || 'fas fa-cloud';
    }

    // Method to set API key (for demo purposes)
    setApiKey(apiKey) {
        this.apiKey = apiKey;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const weatherApp = new WeatherApp();
    
    // For demo purposes, you can set your API key here
    // weatherApp.setApiKey('your-actual-api-key-here');
    
    // Show instructions for API key setup
    console.log('Weather Forecast App initialized!');
    console.log('To use this app, you need to:');
    console.log('1. Get a free API key from https://openweathermap.org/api');
    console.log('2. Replace "YOUR_API_KEY_HERE" in script.js with your actual API key');
    console.log('3. The app will then work with real weather data!');
});

// Demo mode - show sample data when API key is not set
function showDemoMode() {
    const weatherApp = new WeatherApp();
    
    // Override the searchWeather method to show demo data
    weatherApp.searchWeather = function() {
        this.showLoading();
        
        // Simulate API delay
        setTimeout(() => {
            this.displayDemoData();
            this.showWeather();
        }, 1500);
    };
    
    weatherApp.displayDemoData = function() {
        // Demo current weather data
        document.getElementById('cityName').textContent = 'London, GB';
        document.getElementById('currentTemp').textContent = '22°C';
        document.getElementById('weatherDescription').textContent = 'Partly cloudy';
        document.getElementById('weatherIcon').className = 'fas fa-cloud-sun';
        document.getElementById('feelsLike').textContent = '24°C';
        document.getElementById('humidity').textContent = '65%';
        document.getElementById('windSpeed').textContent = '12 km/h';
        document.getElementById('visibility').textContent = '10.0 km';
        
        // Demo forecast data
        const forecastList = document.getElementById('forecastList');
        forecastList.innerHTML = '';
        
        const demoForecast = [
            { day: 'Mon', date: 'Dec 16', temp: 20, icon: 'fas fa-cloud-sun', desc: 'Partly cloudy' },
            { day: 'Tue', date: 'Dec 17', temp: 18, icon: 'fas fa-cloud-rain', desc: 'Light rain' },
            { day: 'Wed', date: 'Dec 18', temp: 15, icon: 'fas fa-cloud', desc: 'Cloudy' },
            { day: 'Thu', date: 'Dec 19', temp: 17, icon: 'fas fa-sun', desc: 'Sunny' },
            { day: 'Fri', date: 'Dec 20', temp: 19, icon: 'fas fa-cloud-sun', desc: 'Partly cloudy' }
        ];
        
        demoForecast.forEach(forecast => {
            const item = document.createElement('div');
            item.className = 'forecast-item';
            item.innerHTML = `
                <div class="forecast-date">${forecast.day}, ${forecast.date}</div>
                <div class="forecast-icon"><i class="${forecast.icon}"></i></div>
                <div class="forecast-temp">${forecast.temp}°C</div>
                <div class="forecast-desc">${forecast.desc}</div>
            `;
            forecastList.appendChild(item);
        });
    };
    
    return weatherApp;
}

// Check if API key is set, if not show demo mode
if (document.getElementById('cityInput').value === '') {
    // Initialize demo mode
    const demoApp = showDemoMode();
}
