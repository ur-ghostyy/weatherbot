async function getWeather(city) {
    const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`
    );

    const data = await response.json();

    console.log("STATUS:", response.status);
    console.log("API RESPONSE:", data);

    let temp = ((data.main.temp) - (273)).toFixed(1)
    let feelLike = ((data.main.feels_like) - (273)).toFixed(1)
    if (!response.ok) {
        throw new Error(data.message);
    }

    return `The temperature in ${data.name} is ${temp}°C feels like ${feelLike}°C`;
}

export default getWeather;