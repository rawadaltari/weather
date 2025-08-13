import React, { useEffect, useState } from "react";
import axios from "axios";
export default function Weather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("https://api.openweathermap.org/data/2.5/weather?lat=33.51&lon=36.29&appid=b52217c509bf317874e49784dfffbbd0&units=metric&lang=ar")
      .then(function (response) {
        setWeather(response.data);
        setLoading(false);
        console.log(response);
      })
      .catch(function (error) {
       
        console.log(error);
      });
  },[]);
  if(loading) return <div className="text-center text-lg ">loading ...</div>;
  return (
    <div className="flex justify-center items-center bg-gray-100  rounded-2xl min-h-screen">
      <div className="mb-4 text-2xl p-6 text-center bg-gray-300">
        <h2>{weather.name}</h2>
        <p className="text-2xl font-bold">{weather.weather[0].description} </p>
        <p className="text-2xl font-bold">rglsdpfvsegok </p>

        <div className="text-3xl text-black mb-2 p-3 text-center">{Math.round(weather.main.temp)}°C</div>
        <div className="flex justify-around text-2xl ">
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
