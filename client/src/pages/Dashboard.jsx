import { useEffect, useState } from "react";
import { getWeather } from "../services/weatherApi";

function Dashboard() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    fetchWeather();
  }, []);

  const fetchWeather = async () => {
    const data = await getWeather("Rishikesh");
    setWeather(data);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-md w-[350px] text-center">
        <h1 className="text-2xl font-bold mb-4">Live Weather</h1>

        {weather ? (
          <div>
            <h2 className="text-xl font-semibold">
              {weather.name}
            </h2>

            <p className="text-4xl font-bold">
              {weather.main.temp}°C
            </p>

            <p className="capitalize">
              {weather.weather[0].description}
            </p>

            <p className="mt-2">
              Wind: {weather.wind.speed} m/s
            </p>
          </div>
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;