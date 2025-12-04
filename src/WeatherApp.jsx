import { useState } from "react"

export const WeatherApp = () => {

    const baseUrl = 'https://api.openweathermap.org/data/2.5/weather'
    const API_KEY = 'bc5d73d7277ee0d9c916c21ebc68791a'
    const difKelvin = 273.15

    const [city, setCity] = useState('')
    const [weatherData, setWeatherData] = useState(null)

    const handleCityChange = (e) => {
        setCity(e.target.value)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if(city.length > 0) fetchWeather()
    }

    const fetchWeather = async() => {
        try {
            const response = await fetch(`${baseUrl}?q=${city}&appid=${API_KEY}`)
            const data = await response.json()
            setWeatherData(data)
        } catch (error) {
            console.error('Ocurrió un error: ',error)
        }
    }

    return (
        <div className="container">
            <h1>Aplicación del clima</h1>

            <form onSubmit={handleSubmit}>
                <input type="text" 
                value={city}
                onChange={handleCityChange} 
                />

                <button type="submit">Buscar</button>
            </form>
            {
                weatherData && (
                    <div>
                        <h2>{weatherData.name}</h2>
                        <p>Temperatura: {parseInt(weatherData.main.temp-difKelvin)}°C</p>
                        <p>Condición meteorológica: {weatherData.weather[0].description}</p>
                        <img src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}/>
                    </div>
                )
            }
        </div>
    )
}
