import { useState, useEffect } from "react";
import { v4 as uuidv4} from "uuid";
import WeatherCard from "./WeatherCard";

const API_KEY = import.meta.env.VITE_API_KEY;

const initialForecasts = [
  {id: uuidv4(), time:"17:00", temp: 19, desc:"clear"},
  {id: uuidv4(), time:"18:00", temp: 18, desc:"clouds"},
  {id: uuidv4(), time:"19:00", temp: 17, desc:"rain"},
  {id: uuidv4(), time:"20:00", temp: 16, desc:"clear"},
]

const newForecasts = [
  {id: uuidv4(), time:"21:00", temp: 17, desc:"clear"},
  {id: uuidv4(), time:"22:00", temp: 16, desc:"clouds"},
]

const WeatherList = () => {
  const [forecasts, setForecasts] = useState(initialForecasts);

  useEffect(() => {
    const fetchForecast = async () => {
      try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=Madrid&units=metric&appid=${API_KEY}`);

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
  }, [])

  const handleClick = () => {
    setForecasts(newForecasts);
  } 

  return (
    <section>
      <h2>Pronóstico</h2>
      <button type="button" onClick={handleClick}>Cambiar ciudad</button>
      {forecasts.map((forecast) => (
        <WeatherCard key={forecast.id} time={forecast.time} temp={forecast.temp} desc={forecast.desc} />
      ))}
    </section>
  );
};

export default WeatherList;
