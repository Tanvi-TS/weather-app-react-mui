import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import ThermostatIcon from '@mui/icons-material/Thermostat';
import './WeatherCard.css';

function WeatherCard({ Weather }) {
    // Basic logic to choose an icon based on temperature
    const getIcon = () => {
        if (Weather.temp > 30) return <WbSunnyIcon className="weather-icon hot" />;
        if (Weather.temp < 10) return <AcUnitIcon className="weather-icon cold" />;
        return <ThunderstormIcon className="weather-icon normal" />;
    };

    return (
        <div className="weather-result-card">
            <div className="card-header">
                <h2>{Weather.city}</h2>
                {getIcon()}
            </div>
            
            <h1 className="main-temp">{Weather.temp}°C</h1>
            <p className="description">{Weather.description}</p>

            <div className="stats-container">
                <div className="stat-box">
                    <ThermostatIcon />
                    <div>
                        <span>Feels Like</span>
                        <p>{Weather.feelsLike}°C</p>
                    </div>
                </div>
                <div className="stat-box">
                    <WaterDropIcon />
                    <div>
                        <span>Humidity</span>
                        <p>{Weather.humidity}%</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default WeatherCard;