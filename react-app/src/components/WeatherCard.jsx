const WeatherCard = ({ weather }) => {
  return (
    <div className="glass weather-card">
      <h2>📍 Gurugram, India</h2>
      <p>🌡️ Temperature: {weather.temperature}°C</p>
      <p>💨 Wind Speed: {weather.windspeed} km/h</p>
      <p>🧭 Wind Direction: {weather.winddirection}°</p>
      <p>⏱️ Time: {weather.time}</p>
    </div>
  );
};

export default WeatherCard;
