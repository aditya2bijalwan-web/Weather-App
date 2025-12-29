import { useRef, useState } from "react";
import axios from "axios";
import WeatherCard from "./WeatherCard";

function App() {
  const [data, setData] = useState(null);
  const cityInput = useRef();

  const getWeather = async () => {
    try {
      const city = cityInput.current.value;
      if (!city) return;

      const API = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=295d85be12b4c362282d5e321ab8b2df&units=metric`;
      const res = await axios.get(API);
      setData(res.data);
    } catch (error) {
      setData(null);
    }
  };

  return (
    <div
      className="
        min-h-screen flex flex-col items-center justify-center px-4
        bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800
      "
    >
      {/* Title */}
      <h1 className="text-white text-4xl font-bold mb-8 flex items-center gap-2">
        🌤️ Weather App
      </h1>

      {/* Search */}
      <div className="flex mb-8 shadow-xl">
        <input
          ref={cityInput}
          type="text"
          placeholder="Enter city name"
          onKeyDown={(e) => e.key === "Enter" && getWeather()}
          className="
            p-3 rounded-l-lg outline-none w-56
            bg-slate-800 text-white placeholder-gray-400
            focus:ring-2 focus:ring-blue-400
            transition
          "
        />
        <button
          onClick={getWeather}
          className="
            px-6 rounded-r-lg font-semibold text-white
            bg-blue-500 hover:bg-blue-600
            transition-all duration-200
          "
        >
          Get
        </button>
      </div>

      {/* Weather Card */}
      <WeatherCard data={data} />
    </div>
  );
}

export default App;
