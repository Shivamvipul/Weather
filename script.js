const API_KEY = "f198c45b19664cb8deda45e6ad5c2cc4";
const BASE = "https://api.openweathermap.org/data/2.5/weather";

let history = [];

async function getWeather() {
    const city = document.getElementById("cityInput").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    try {
        const response = await axios.get(
            `${BASE}?q=${city}&appid=${API_KEY}&units=metric`
        );

        const data = response.data;

        document.getElementById("weather").innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <p>🌡 Temperature: ${data.main.temp} °C</p>
            <p>💧 Humidity: ${data.main.humidity}%</p>
            <p>🌬 Wind Speed: ${data.wind.speed} m/s</p>
            <p>☁ Sky: ${data.weather[0].description}</p>
        `;

        history.push(data.name);

        let list = "";
        history.forEach((city, index) => {
            list += `<li>${index + 1}. ${city}</li>`;
        });

        document.getElementById("history").innerHTML = list;

    } catch (error) {
        document.getElementById("weather").innerHTML =
            "<p>❌ City not found!</p>";
    }
}
