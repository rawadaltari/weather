import { useState, useEffect } from "react";
import axios from "axios";

function WeatherCard() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=33.51&lon=36.29&appid=b52217c509bf317874e49784dfffbbd0&units=metric&lang=ar"
      )
      .then((response) => {
        setWeather(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  if (loading) return <div className="text-center text-lg ">loading ...</div>;

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-80 text-center">
        <h2 className="text-2xl font-bold mb-2">{weather.name}</h2>
        <p className="text-gray-500 mb-4">{weather.weather[0].description}</p>
        <p className="text-2xl font-bold">rglsdpfvsegok </p>
        <div className="text-6xl font-bold mb-4">
          {Math.round(weather.main.temp)}°C
        </div>
        <div className="flex justify-around text-sm text-gray-600">
          <div>
            <p>🌡️ حرارة قصوى</p>
            <p>{Math.round(weather.main.temp_max)}°C</p>
          </div>
          <div>
            <p>❄️ حرارة دنيا</p>
            <p>{Math.round(weather.main.temp_min)}°C</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
