// function to fetch weather data from the API
async function weatherService (cityName, latitude, longitude){
  try{
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`)
    const data = await response.json()

    const res= {
        cityName: cityName,
        temperature: data.current_weather.temperature,
        windSpeed: data.current_weather.windspeed,
        timestamp: data.current_weather.time,
        weatherLabel: temperatureToLabel(data.current_weather.temperature),
    }
    return res
  } catch (error) {
    console.error('Error fetching weather data:', error)
    return null
  }
}


// function to convert temperature to label
function temperatureToLabel(temperature) {
  if (temperature > 30) {
    return "hot"
  } else if (temperature < 10) {
    return "cold"
  } else {
    return "warm"
  }
}

export default weatherService