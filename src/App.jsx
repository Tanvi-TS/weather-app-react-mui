import { useState } from 'react';
import CityForm from './CityForm';
import WeatherCard from './WeatherCard';
import './CityForm.css'; // Importing CSS here so it covers the whole app

function App() {
  const [Weather, setWeather] = useState(null);

  return (
    <main className="weather-page">
      <div className="app-container">
        <CityForm setWeather={setWeather} />
        {Weather && <WeatherCard Weather={Weather} />}
      </div>
    </main>
  );
}

export default App;