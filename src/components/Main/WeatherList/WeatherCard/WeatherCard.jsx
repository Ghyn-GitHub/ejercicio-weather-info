

const WeatherCard = ({ time, temp, desc, icon}) => {
  return (
    <article>
      <p>{time}</p>
      <p>{temp} °C</p>
      <p>{desc}</p>
      <img src={`https://openweathermap.org/img/wn/${icon}@2x.png`} alt="" width="100" height="100" />
    </article>
  );
};

export default WeatherCard;
