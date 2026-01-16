import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import SendIcon from "@mui/icons-material/Send";
import { useState } from "react";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const API_URL = import.meta.env.VITE_WEATHER_API_URL;

function CityForm({ setWeather }) {
  const [city, setCity] = useState("");
  const [error, setError] = useState(false);

  function handleChange(event) {
    setCity(event.target.value);
    if(error){
        setError(false);
    }
  }

  let getWeatherInfo = async () => {
    let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
    let jsonResponse = await response.json();
    console.log(jsonResponse);
    if (jsonResponse.cod === "404") {
        setError(true);
        setWeather(null); 
        return;
    }
    setWeather({
      city: city,
      temp: jsonResponse.main.temp,
      feelsLike: jsonResponse.main.feels_like,
      humidity: jsonResponse.main.humidity,
      description: jsonResponse.weather[0].description
    });
  };

  async function handleSubmit(event) {
    event.preventDefault();
    await getWeatherInfo();
    setCity("");
  }

  return (
    <div className="weather-card">
      <h1 className="hero-title">Weather App</h1>
      <p className="hero-subtitle">Get real-time weather updates</p>

      <form className="search-area" onSubmit={handleSubmit}>
        <TextField
          placeholder="Enter city name"
          variant="outlined"
          size="small"
          fullWidth
          required
          value={city}
          onChange={handleChange}
        />
        <Button
          type="submit"
          variant="contained"
          endIcon={<SendIcon />}
          className="search-btn"
        >
          Search
        </Button>
      </form>
      {error && <p style={{ color: "red", marginTop: "15px" }}>No such place exists!</p>}
    </div>
  );
}

export default CityForm;