import { useState, useEffect } from "react";
import { v4 as uuidv4} from "uuid";
import WeatherCard from "./WeatherCard";

const API_KEY = import.meta.env.VITE_API_KEY;

const WeatherList = () => {
  const [forecasts, setForecasts] = useState([]);
  const [city, setCity] = useState("Madrid");
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    const fetchForecast = async () => {
      try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`);

        if (!response.ok) {
          throw new Error(`Error ${response.status}`);
        }

        const data = await response.json();
        console.log(data);

        const newData = data.list.map((item) => ({
          id: uuidv4(),
          time: item.dt_txt,
          temp: item.main.temp,
          desc: item.weather[0].main,
        }))
        setForecasts(newData);
      } catch (error) {
        console.error(error);
      }
    }
    fetchForecast();
  }, [city])

  const handleChange = (event) => {
    setInputValue(event.target.value);
  }

  const handleSubmit = (event) => {
    event.preventDefault();

    const newCity = inputValue.trim();
    if (!newCity) return;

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
      <h2>Pronóstico de {city}</h2>
      {forecasts.map((forecast) => (
        <WeatherCard key={forecast.id} time={forecast.time} temp={forecast.temp} desc={forecast.desc} />
      ))}
    </section>
  );
};

export default WeatherList;
