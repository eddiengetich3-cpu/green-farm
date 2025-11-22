// Weather service for fetching and processing weather data
// Uses OpenWeatherMap API (free tier available)

const WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY?.trim() || 'demo_key';
const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Fallback weather data for offline/demo mode
const getFallbackWeather = (location) => {
  return {
    temperature: 28,
    humidity: 65,
    rainfall: 5,
    windSpeed: 12,
    condition: 'partly cloudy',
    timestamp: new Date().toISOString()
  };
};

export const getWeatherData = async (location) => {
  // Check if we have valid API key and location coordinates
  const hasValidKey = WEATHER_API_KEY && WEATHER_API_KEY !== 'demo_key' && WEATHER_API_KEY.trim() !== '';
  const hasValidLocation = location && location.lat && location.lon;
  
  if (!hasValidKey || !hasValidLocation) {
    console.log('Using fallback weather data', { 
      hasValidKey, 
      hasValidLocation,
      apiKey: WEATHER_API_KEY ? 'present' : 'missing'
    });
    return getFallbackWeather(location);
  }

  try {
    const url = `${WEATHER_API_URL}?lat=${location.lat}&lon=${location.lon}&appid=${WEATHER_API_KEY}&units=metric`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error('Weather API error');
    }

    const data = await response.json();
    
    // Extract forecast data (simplified - in production, use forecast API)
    const forecast = data.rain?.['1h'] || 0;
    
    return {
      temperature: Math.round(data.main.temp),
      humidity: data.main.humidity,
      rainfall: Math.round(forecast * 10) / 10, // Convert to mm
      windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
      condition: data.weather[0].description,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error('Error fetching weather:', error);
    // Return fallback data on error
    return getFallbackWeather(location);
  }
};

export const getAdvisory = (crop, weather) => {
  const recommendations = [];
  
  // Temperature-based recommendations
  if (weather.temperature > 30) {
    recommendations.push(
      `High temperatures (${weather.temperature}°C) detected. Water your ${crop} early in the morning or late evening to reduce evaporation.`
    );
  } else if (weather.temperature < 15) {
    recommendations.push(
      `Cool temperatures detected. Consider using mulch or row covers to protect your ${crop} from cold stress.`
    );
  } else {
    recommendations.push(
      `Temperature conditions (${weather.temperature}°C) are favorable for ${crop} growth.`
    );
  }

  // Rainfall-based recommendations
  if (weather.rainfall < 5) {
    recommendations.push(
      `Low rainfall expected. Ensure adequate irrigation for your ${crop}. Check soil moisture regularly.`
    );
  } else if (weather.rainfall > 20) {
    recommendations.push(
      `Heavy rainfall expected. Ensure proper drainage to prevent waterlogging. Consider covering sensitive crops.`
    );
  } else {
    recommendations.push(
      `Moderate rainfall conditions are good for ${crop}. Natural irrigation should help.`
    );
  }

  // Humidity-based recommendations
  if (weather.humidity > 75) {
    recommendations.push(
      `High humidity (${weather.humidity}%) increases disease risk. Monitor for fungal infections and ensure good air circulation.`
    );
  } else if (weather.humidity < 40) {
    recommendations.push(
      `Low humidity detected. Your ${crop} may need more frequent watering.`
    );
  }

  // Crop-specific recommendations
  const cropSpecific = getCropSpecificAdvice(crop, weather);
  if (cropSpecific) {
    recommendations.push(cropSpecific);
  }

  return {
    recommendations,
    timestamp: new Date().toISOString()
  };
};

const getCropSpecificAdvice = (crop, weather) => {
  const cropLower = crop.toLowerCase();
  
  if (cropLower.includes('maize') || cropLower.includes('corn')) {
    if (weather.temperature > 30) {
      return 'Maize is sensitive to heat stress. Provide shade during peak hours if possible.';
    }
    if (weather.rainfall < 5) {
      return 'Maize needs consistent moisture. Water deeply but less frequently.';
    }
  }
  
  if (cropLower.includes('rice')) {
    if (weather.rainfall < 10) {
      return 'Rice requires standing water. Ensure paddy fields maintain adequate water levels.';
    }
  }
  
  if (cropLower.includes('tomato')) {
    if (weather.humidity > 70) {
      return 'High humidity can cause tomato blight. Use fungicides preventively and ensure spacing for air flow.';
    }
  }
  
  if (cropLower.includes('bean')) {
    if (weather.rainfall > 15) {
      return 'Beans are sensitive to waterlogging. Ensure well-drained soil.';
    }
  }

  return null;
};

