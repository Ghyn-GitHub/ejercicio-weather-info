import { useState, useEffect } from "react";
import { v4 as uuidv4} from "uuid";
import WeatherCard from "./WeatherCard";

const API_KEY = import.meta.env.VITE_API_KEY;

const WeatherList = () => {
  const [forecasts, setForecasts] = useState([]);
  const [city, setCity] = useState("Madrid");
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState("");
  const [coords, setCoords] = useState(null)
  

  useEffect(() => {
    let ignore = false;
    const fetchForecast = async () => {
      try {
        const query = coords
          ? `lat=${coords.latitude}&lon=${coords.longitude}`
          : `q=${encodeURIComponent(city)}`
        const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?${query}&units=metric&appid=${API_KEY}`);

        if (!response.ok) {
          throw new Error(`Error ${response.status}`);
        }

        const data = await response.json();
        if (ignore) return;

        const newData = data.list.map((item) => ({
          id: uuidv4(),
          time: item.dt_txt,
          temp: item.main.temp,
          desc: item.weather[0].main,
          icon: item.weather[0].icon,
        }))
        setForecasts(newData);
        setError("");
      } catch (err) {
        if (ignore) return;
        console.error(err);
        setForecasts([]);
        setError("No se ha podido cargar el pronóstico. Revisa la ciudad y tu conexión.")
      }
    }
    fetchForecast();

    return () => {
      ignore = true;
    }
  }, [city, coords])

  useEffect(() => {
    const handleSuccess = (position) => {
      setCoords({latitude:position.coords.latitude, longitude:position.coords.longitude});
    }

    const handleError = (err) => {
      console.error(err.message);
    }
    navigator.geolocation.getCurrentPosition(handleSuccess, handleError);
  }, [])

  const handleChange = (event) => {
    setInputValue(event.target.value);
  }

  const handleSubmit = (event) => {
    event.preventDefault();

    const newCity = inputValue.trim();
    if (!newCity) return;

    setCoords(null);
    setCity(newCity);
    setInputValue("");
  }
  

  return (
    <section>
      <form onSubmit={handleSubmit}>
        <label htmlFor="city">Ciudad</label>
        <input id="city" type="text" value={inputValue} onChange={handleChange} />
        <button type="submit">Buscar</button>
      </form>
      <h2>Pronóstico de {coords ? "tu ubicación" : city}</h2>
      {error && <p role="alert">{error}</p>}
      {forecasts.map((forecast) => (
        <WeatherCard key={forecast.id} time={forecast.time} temp={forecast.temp} desc={forecast.desc} icon={forecast.icon} />
      ))}
    </section>
  );
};

export default WeatherList;
