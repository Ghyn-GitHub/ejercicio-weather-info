import "./WeatherCard.css";

const WeatherCard = ({ time, temp, desc, icon}) => {
  const formattedTime = new Date(time).toLocaleString("es-ES", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  })

  return (
    <article className="weather-card" data-weather={desc}>
      <p className="weather-card-time">{formattedTime}</p>
      <p className="weather-card-temp">{Math.round(temp)} °C</p>
      <p className="weather-card-desc">{desc}</p>
      <img className="weather-card-icon" src={`https://openweathermap.org/img/wn/${icon}@2x.png`} alt="" width="100" height="100" />
    </article>
  );
};

export default WeatherCard;
