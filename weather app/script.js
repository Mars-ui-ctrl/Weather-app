// taking variables from html

const apiKey = "1670991dfa74daee8c0e8804431faea8";
// let city;

const searchBar = document.getElementById('search-bar');
const searchBtn = document.getElementById('search-btn');
const temperature = document.querySelector('.temp');
const cityName = document.querySelector('.city');
const weatherImg = document.getElementById('weather-img');
const humidity = document.querySelector('.humidity');
const windSpeed = document.querySelector('.wind');
const errorSound = document.getElementById('error-sound');


const weatherIcons = {
    clear: "images/clear.png",
    rain: "images/rain.png",
    snow: "images/snow.png",
    wind: "images/wind.png",
    clouds: "images/clouds.png",
    drizzle: "images/drizzle.png",
    mist: "images/mist.png",
    humidity: "images/humidity.png"
};
// logic starts here


//making taking search input , making button work and fetching api

function handleSearch() {
    const searchValue = searchBar.value;
    if (searchValue) {
        fetchWeather(searchValue);
    }

}
searchBtn.addEventListener('click', () => {
    handleSearch();
})
searchBar.addEventListener('keydown', (e) => {
    const key = e.key;
    if (key === 'Enter') {
        handleSearch();
    }
})
// searchBtn.addEventListener('click', () => {

// });
const fetchWeather = async (searchValue) => {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${searchValue}&appid=${apiKey}&units=metric`;
    try {
        const response = await fetch(url);

        const data = await response.json();
        if (response.ok) {
            cityName.textContent = data.name;
            temperature.textContent = `${Math.round(data.main.temp)}°C`;
            humidity.textContent = `${Math.round(data.main.humidity)}%`;
            windSpeed.textContent = `${Math.round(data.wind.speed)}km/h`;
            let condition = data.weather[0].main.toLowerCase();   // e.g. "Clear"
            // Match icon if available
            if (weatherIcons[condition]) {
                weatherImg.src = weatherIcons[condition];
            } else {
                // Fallback to clouds if unknown condition
                weatherImg.src = weatherIcons["clouds"];
            }
        }
        // if(data.weather[0].main == "Clouds"){
        //     weatherImg.src = "images/clouds.png";
        // }
        // else if(data.weather[0].main == "Clear"){
        //     weatherImg.src = "images/clear.png";
        // }
        // else if(data.weather[0].main == "Rain"){
        //     weatherImg.src = "images/rain.png";
        // }
        // else if(data.weather[0].main == "Drizzle"){
        //     weatherImg.src = "images/drizzle.png";
        // }
        // else if(data.weather[0].main == "Mist"){
        //     weatherImg.src = "images/mist.png";
        // }

        else {
            cityName.classList.add("error");
            errorSound.volume = 1;
            errorSound.currentTime = 0;
            errorSound.play();
            cityName.textContent = "City not found ❌";
            temperature.textContent = "--°C";
            weatherImg.src = "images/clear.png"; // fallback
            setTimeout(() => {
                cityName.classList.remove("error");
                cityName.textContent = "";
                temperature.textContent = "";
            }, 1500);
        }

    } catch (error) {
        errorSound.currentTime = 0;
        errorSound.play();
        cityName.textContent = "Network error 🌐";
        temperature.textContent = "--°C";
        weatherImg.src = "images/clear.png";
        console.error("Error fetching weather data:", error);

    }


};


