const apiKey = "09a80550efa37d21b0a99527a8b4dcbc"; // حطي الـ Key بتاعك هنا
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const cityInput = document.querySelector("#city-input");
const searchBtn = document.querySelector("#search-btn");
const weatherBox = document.querySelector("#weather-box");
const errorMsg = document.querySelector("#error-msg");

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if (response.status == 404) {
        errorMsg.style.display = "block";
        weatherBox.style.display = "none";
    } else {
        var data = await response.json();

        // تحديث البيانات في الصفحة
        document.querySelector("#city-name").innerHTML = data.name;
        document.querySelector("#temp").innerHTML = Math.round(data.main.temp) + "°c";
        document.querySelector("#humidity").innerHTML = data.main.humidity + "%";
        document.querySelector("#wind").innerHTML = data.wind.speed + " km/h";

        // تغيير الأيقونة بناءً على حالة الجو
        const iconCode = data.weather[0].icon;
        document.querySelector("#weather-icon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        weatherBox.style.display = "block";
        errorMsg.style.display = "none";
    }
}

searchBtn.addEventListener("click", () => {
    checkWeather(cityInput.value);
});

// السماح بالبحث عند الضغط على زرار Enter
cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        checkWeather(cityInput.value);
    }
});