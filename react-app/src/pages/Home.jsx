import { useEffect, useState } from "react";
import WeatherCard from "../components/WeatherCard";

const Home = () => {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=28.4595&longitude=77.0266&current_weather=true"
    )
      .then((res) => res.json())
      .then((data) => setWeather(data.current_weather));
  }, []);

  return (
    <div className="page">
      <h1>Real-Time Weather</h1>
      {weather ? <WeatherCard weather={weather} /> : <p>Loading...</p>}
    </div>
  );
};

export default Home;
