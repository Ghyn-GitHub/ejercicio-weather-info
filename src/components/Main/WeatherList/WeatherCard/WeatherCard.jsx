

const WeatherCard = ({ time, temp, desc}) => {
  return (
    <article>
      <p>{time}</p>
      <p>{temp} °C</p>
      <p>{desc}</p>
    </article>
  );
};

export default WeatherCard;
