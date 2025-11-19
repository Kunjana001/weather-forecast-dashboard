async function getWeather() {
    const city = document.getElementById("cityInput").value;

    if (!city) {
        alert("Please enter a city");
        return;
    }

    const url = `https://goweather.herokuapp.com/weather/${city}`;

    try {
        const res = await fetch(url);
        const data = await res.json();

        if (!data.temperature) {
            alert("City not found or not supported");
            return;
        }

        displayCurrentWeather(city, data);
        displayForecast(data.forecast);

    } catch (err) {
        alert("Error fetching weather data");
        console.log(err);
    }
}

function displayCurrentWeather(city, data) {
    document.getElementById("currentWeather").innerHTML = `
        <h2>${city.toUpperCase()}</h2>
        <p><strong>Temperature:</strong> ${data.temperature}</p>
        <p><strong>Wind:</strong> ${data.wind}</p>
        <p><strong>Description:</strong> ${data.description}</p>
    `;
}

function displayForecast(forecast) {
    const container = document.getElementById("forecastContainer");
    container.innerHTML = "";

    forecast.forEach(day => {
        container.innerHTML += `
            <div class="forecast-card">
                <h3>${day.day}</h3>
                <p><strong>Temp:</strong> ${day.temperature}</p>
                <p><strong>Wind:</strong> ${day.wind}</p>
            </div>
        `;
    });
}





