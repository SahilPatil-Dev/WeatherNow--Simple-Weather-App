const apiKey = 'YOUR_API_KEY_HERE'; // Replace with your actual OpenWeatherMap API key

document.getElementById('search-btn').addEventListener('click', function () {
  const city = document.getElementById('city-input').value.trim();
  if (city) {
    fetchWeatherData(city);
  } else {
    alert('Please enter a city name.');
  }
});

// Trigger search on Enter key
document.getElementById('city-input').addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    document.getElementById('search-btn').click();
  }
});

function fetchWeatherData(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.cod === 200) {
        displayWeatherData(data);
      } else if (data.cod === 401) {
        alert('Invalid API key. Please check your key.');
      } else if (data.cod === '404') {
        alert('City not found. Please check the spelling.');
      } else {
        alert(`Error: ${data.message}`);
      }
    })
    .catch(error => {
      console.error('Error fetching weather data:', error);
      alert('An error occurred. Please try again later.');
    });
}

function displayWeatherData(data) {
  document.getElementById('location').textContent = `${data.name}, ${data.sys.country}`;
  document.getElementById('temperature').textContent = `Temperature: ${data.main.temp}°C`;
  document.getElementById('description').textContent = `Weather: ${data.weather[0].description}`;
  document.getElementById('humidity').textContent = `Humidity: ${data.main.humidity}%`;
  document.getElementById('wind-speed').textContent = `Wind Speed: ${data.wind.speed} m/s`;
}
