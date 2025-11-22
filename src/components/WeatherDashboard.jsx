import { Cloud, Droplets, Wind, Sun, Thermometer } from 'lucide-react';

function WeatherDashboard({ weather, crop }) {
  if (!weather) return null;

  const getWeatherIcon = (condition) => {
    const lower = condition.toLowerCase();
    if (lower.includes('rain')) return <Droplets className="w-8 h-8 text-blue-500" />;
    if (lower.includes('cloud')) return <Cloud className="w-8 h-8 text-gray-500" />;
    if (lower.includes('clear') || lower.includes('sun')) return <Sun className="w-8 h-8 text-yellow-500" />;
    return <Cloud className="w-8 h-8 text-gray-400" />;
  };

  const getTemperatureColor = (temp) => {
    if (temp > 30) return 'text-red-600';
    if (temp > 25) return 'text-orange-600';
    if (temp > 15) return 'text-green-600';
    return 'text-blue-600';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4">
      <h2 className="text-lg font-semibold mb-3 text-gray-800">
        🌤️ Weather Conditions
      </h2>
      
      <div className="grid grid-cols-2 gap-3">
        {/* Temperature */}
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Thermometer className="w-5 h-5 text-orange-600" />
            <span className="text-xs font-medium text-gray-600">Temperature</span>
          </div>
          <div className={`text-2xl font-bold ${getTemperatureColor(weather.temperature)}`}>
            {weather.temperature}°C
          </div>
        </div>

        {/* Humidity */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Droplets className="w-5 h-5 text-blue-600" />
            <span className="text-xs font-medium text-gray-600">Humidity</span>
          </div>
          <div className="text-2xl font-bold text-blue-600">
            {weather.humidity}%
          </div>
        </div>

        {/* Rainfall */}
        <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Cloud className="w-5 h-5 text-cyan-600" />
            <span className="text-xs font-medium text-gray-600">Rainfall</span>
          </div>
          <div className="text-2xl font-bold text-cyan-600">
            {weather.rainfall}mm
          </div>
        </div>

        {/* Wind Speed */}
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Wind className="w-5 h-5 text-gray-600" />
            <span className="text-xs font-medium text-gray-600">Wind</span>
          </div>
          <div className="text-2xl font-bold text-gray-600">
            {weather.windSpeed} km/h
          </div>
        </div>
      </div>

      {/* Condition Description */}
      <div className="mt-3 pt-3 border-t border-gray-200">
        <div className="flex items-center gap-2 text-sm text-gray-700">
          {getWeatherIcon(weather.condition)}
          <span className="capitalize">{weather.condition}</span>
        </div>
      </div>

      {/* Quick Insight */}
      <div className="mt-3 pt-3 border-t border-gray-200">
        <p className="text-xs text-gray-600">
          <strong>Quick Insight:</strong> {weather.condition === 'clear' 
            ? 'Good weather for field work and crop monitoring.'
            : weather.condition.includes('rain')
            ? 'Rain expected. Good for irrigation, but watch for waterlogging.'
            : 'Cloudy conditions. Monitor crop health closely.'}
        </p>
      </div>
    </div>
  );
}

export default WeatherDashboard;

