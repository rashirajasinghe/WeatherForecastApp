# Weather Forecast App

A modern, responsive weather forecast application that displays real-time weather information and 5-day forecasts for any city worldwide.

## Features

- 🌤️ **Real-time Weather Data**: Get current weather conditions for any city
- 📅 **5-Day Forecast**: View detailed weather predictions for the next 5 days
- 🔍 **City Search**: Search for weather by city name
- 📍 **Quick Location Buttons**: Quick access to popular cities (London, New York, Tokyo, Paris)
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- 🎨 **Modern UI**: Beautiful gradient design with smooth animations
- ⚡ **Fast Loading**: Optimized for quick data retrieval and display

## Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Modern JavaScript with async/await
- **OpenWeatherMap API**: Free weather data service
- **Font Awesome**: Icons for weather conditions and UI elements

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection
- OpenWeatherMap API key (free)

### Installation

1. **Clone or Download** the project files to your local machine
2. **Get API Key**:
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Generate your API key
3. **Configure API Key**:
   - Open `script.js` file
   - Replace `YOUR_API_KEY_HERE` with your actual API key
   - Save the file

### Running the Application

1. **Open** `index.html` in your web browser
2. **Search** for any city using the search box
3. **Click** on quick location buttons for popular cities
4. **View** current weather and 5-day forecast

## API Setup

### Getting Your OpenWeatherMap API Key

1. Go to [OpenWeatherMap API](https://openweathermap.org/api)
2. Click "Sign Up" to create a free account
3. Verify your email address
4. Go to your account dashboard
5. Navigate to "API keys" section
6. Copy your default API key

### Configuring the API Key

In `script.js`, find this line:
```javascript
this.apiKey = 'YOUR_API_KEY_HERE';
```

Replace `YOUR_API_KEY_HERE` with your actual API key:
```javascript
this.apiKey = 'your-actual-api-key-here';
```

## Usage

### Searching for Weather

1. **Type** a city name in the search box
2. **Press Enter** or click the search button
3. **View** the current weather and forecast

### Quick Location Access

Click on any of the predefined location buttons:
- London
- New York
- Tokyo
- Paris

### Weather Information Displayed

**Current Weather:**
- City name and country
- Current temperature
- Weather description
- Weather icon
- Feels like temperature
- Humidity percentage
- Wind speed
- Visibility

**5-Day Forecast:**
- Day of the week and date
- Weather icon
- Temperature
- Weather description

## File Structure

```
WeatherForecastApp/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Customization

### Adding More Quick Location Buttons

In `index.html`, add more buttons in the location-buttons div:
```html
<button class="location-btn" data-city="CityName">CityName</button>
```

### Changing the Color Scheme

In `styles.css`, modify the gradient colors:
```css
background: linear-gradient(135deg, #your-color-1 0%, #your-color-2 100%);
```

### Adding More Weather Details

You can extend the weather details section by:
1. Adding new detail items in the HTML
2. Updating the `displayCurrentWeather` method in JavaScript
3. Styling the new elements in CSS

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## API Rate Limits

The free OpenWeatherMap API has the following limits:
- 60 calls per minute
- 1,000,000 calls per month

For most personal use, these limits are more than sufficient.

## Troubleshooting

### Common Issues

1. **"City not found" error**:
   - Check the spelling of the city name
   - Try including country code (e.g., "London, GB")

2. **"Invalid API key" error**:
   - Verify your API key is correct
   - Ensure you've activated your API key

3. **No data loading**:
   - Check your internet connection
   - Verify the API key is properly set
   - Check browser console for errors

### Demo Mode

If no API key is configured, the app will show demo data for demonstration purposes.

## Contributing

Feel free to contribute to this project by:
- Reporting bugs
- Suggesting new features
- Improving the code
- Enhancing the UI/UX

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- [OpenWeatherMap](https://openweathermap.org/) for providing the weather API
- [Font Awesome](https://fontawesome.com/) for the beautiful icons
- The open-source community for inspiration and resources

## Support

If you encounter any issues or have questions:
1. Check the troubleshooting section above
2. Review the browser console for error messages
3. Ensure your API key is correctly configured
4. Verify your internet connection

---

Made with ❤️ for weather enthusiasts around the world!