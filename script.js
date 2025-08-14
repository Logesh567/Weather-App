async function getWeather() {
      const apiKey = '9ce7c34da862699eb65fac6c3446fec0'; // Replace with your API key if needed
      const city = document.getElementById('cityInput').value;
      const resultDiv = document.getElementById('weatherResult');

      if (!city) {
        resultDiv.innerHTML = "<p>Please enter a city name.</p>";
        return;
      }

      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

      try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === 200) {
          const weatherHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <p>🌡️ Temp: ${data.main.temp} °C</p>
            <p>📋 Condition: ${data.weather[0].description}</p>
            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather Icon" />
          `;
          resultDiv.innerHTML = weatherHTML;
        } else {
          resultDiv.innerHTML = `<p>City not found. Try again.</p>`;
        }
      } catch (error) {
        resultDiv.innerHTML = `<p>Error fetching data. Please try later.</p>`;
        console.error(error);
      }
    }