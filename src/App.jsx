import { useRef, useState } from "react";
import axios from "axios";
import WeatherCard from "./WeatherCard";

function App() {
  const [data, setData] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const cityInput = useRef();

  const getWeather = async () => {
    const city = cityInput.current.value;
    if (!city) return;

    setHasSearched(true);

    try {
      const API = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=295d85be12b4c362282d5e321ab8b2df&units=metric`;
      const res = await axios.get(API);
      setData(res.data);
    } catch (error) {
      setData(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4
      bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800"
    >
      <h1 className="text-white text-4xl font-bold mb-8">
        🌤️ Weather App
      </h1>

      <div className="flex mb-8 shadow-xl">
        <input
          ref={cityInput}
          type="text"
          placeholder="Enter city name"
          onKeyDown={(e) => e.key === "Enter" && getWeather()}
          className="p-3 rounded-l-lg outline-none w-56
            bg-slate-800 text-white placeholder-gray-400"
        />
        <button
          onClick={getWeather}
          className="px-6 rounded-r-lg font-semibold text-white
            bg-blue-500 hover:bg-blue-600 transition"
        >
          Get
        </button>
      </div>

      <WeatherCard data={data} hasSearched={hasSearched} />
    </div>
  );
}

export default App;
