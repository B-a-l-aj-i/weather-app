import weatherService from './weatherService.js'
console.log("weather app started app.js.....");

const cities = [
    { name: "Chennai", lat: 13.08, lon: 80.27 },
    { name: "Mumbai", lat: 19.07, lon: 72.87 },
    { name: "Delhi", lat: 28.61, lon: 77.20 },
    { name: "Bangalore", lat: 12.97, lon: 77.59 },
    { name: "Hyderabad", lat: 17.38, lon: 78.48 }
]


const weatherData = await Promise.all(cities.map(city => weatherService(city.name, city.lat, city.lon)))
console.log(weatherData)

const tableBody = document.getElementById("weather-table")

// sorting based on temperature
const sortedWeatherData = weatherData.sort((a, b) => b.temperature - a.temperature)


// displaying the weather data in the table
sortedWeatherData.forEach((data) => {
    if (!data) return
    const row = document.createElement("tr")
    row.innerHTML = `
        <td>${data.cityName}</td>
        <td>${data.temperature}</td>
        <td>${data.windSpeed}</td>
        <td>${data.timestamp}</td>
        <td>${data.weatherLabel}</td>
        
    `
    tableBody.appendChild(row)
})

const refetchButton = document.getElementById("refetch")


// event listener to refetch weather data, since this app has just weather data so we are reloading the page to get the latest data
refetchButton.addEventListener("click", () => {
    console.log("Refetching weather data...");
    window.location.reload()

})