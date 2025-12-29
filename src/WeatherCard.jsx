import React from "react";

function WeatherCard({ data }) {
  if (!data) {
    return (
      <p className="text-gray-300 text-lg mt-4">
        ❌ No city found
      </p>
    );
  }

  return (
    <div
      className="
        mt-4 w-80 p-6 rounded-2xl
        text-white shadow-2xl
        transition-all duration-500 ease-out
        bg-slate-800/90 backdrop-blur-md
      "
    >
      {/* Date & Time */}
      <p className="text-center text-xs text-gray-400 mb-2">
        {new Date().toLocaleString()}
      </p>

      {/* Weather Icon */}
      <img
        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
        alt="weather icon"
        className="mx-auto"
      />

      {/* City */}
      <h2 className="text-xl font-semibold text-center mb-1">
        📍 {data.name}, {data.sys.country}
      </h2>

      {/* Condition */}
      <p className="text-center text-sm text-gray-300 mb-4 capitalize">
        {data.weather[0].description}
      </p>

      {/* Temperature */}
      <p className="text-5xl font-bold text-center mb-4 text-blue-400">
        {Math.round(data.main.temp)}°
      </p>

      {/* Min / Max */}
      <div className="flex justify-between text-sm text-gray-300 mb-4">
        <p>⬆ Max: {Math.round(data.main.temp_max)}°</p>
        <p>⬇ Min: {Math.round(data.main.temp_min)}°</p>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-600 my-4" />

      {/* Extra Info */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="text-center">
          <p className="text-gray-400">Feels Like</p>
          <p className="font-semibold text-white">
            {Math.round(data.main.feels_like)}°
          </p>
        </div>

        <div className="text-center">
          <p className="text-gray-400">Wind</p>
          <p className="font-semibold text-white">
            {data.wind.speed} km/h
          </p>
        </div>

        <div className="text-center">
          <p className="text-gray-400">Humidity</p>
          <p className="font-semibold text-white">
            {data.main.humidity}%
          </p>
        </div>

        <div className="text-center">
          <p className="text-gray-400">Pressure</p>
          <p className="font-semibold text-white">
            {data.main.pressure} hPa
          </p>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
