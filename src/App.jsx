import { useState, useEffect } from 'react';
import { registerSW } from 'virtual:pwa-register';
import { Home, RefreshCw, Calculator, Cloud, LayoutDashboard } from 'lucide-react';
import CropLocationInput from './components/CropLocationInput';
import WeatherDashboard from './components/WeatherDashboard';
import ChatInterface from './components/ChatInterface';
import AdvisoryAlerts from './components/AdvisoryAlerts';
import LanguageSwitcher from './components/LanguageSwitcher';
import EmissionCalculator from './components/EmissionCalculator';
import Dashboard from './components/Dashboard';
import { getWeatherData, getAdvisory } from './services/weatherService';
import { getChatResponse } from './services/chatService';

function App() {
  const [crop, setCrop] = useState(null);
  const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState(null);
  const [advisory, setAdvisory] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [currentView, setCurrentView] = useState('dashboard'); // 'homepage', 'dashboard', 'advisory', 'emissions'

  useEffect(() => {
    // Register service worker for PWA
    const updateSW = registerSW({
      immediate: true,
      onRegistered(r) {
        console.log('SW Registered:', r);
      },
      onRegisterError(error) {
        console.log('SW registration error', error);
      },
    });

    // Monitor online/offline status
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Load cached data if offline
    if (isOffline) {
      const cachedWeather = localStorage.getItem('cachedWeather');
      const cachedAdvisory = localStorage.getItem('cachedAdvisory');
      if (cachedWeather) setWeather(JSON.parse(cachedWeather));
      if (cachedAdvisory) setAdvisory(JSON.parse(cachedAdvisory));
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [isOffline]);

  useEffect(() => {
    if (crop && location) {
      loadWeatherAndAdvisory();
    }
  }, [crop, location]);

  const loadWeatherAndAdvisory = async () => {
    try {
      const weatherData = await getWeatherData(location);
      setWeather(weatherData);
      localStorage.setItem('cachedWeather', JSON.stringify(weatherData));

      const advisoryData = getAdvisory(crop, weatherData);
      setAdvisory(advisoryData);
      localStorage.setItem('cachedAdvisory', JSON.stringify(advisoryData));

      // Generate alerts
      const newAlerts = generateAlerts(crop, weatherData);
      setAlerts(newAlerts);
    } catch (error) {
      console.error('Error loading weather:', error);
      // Use cached data if available
      const cachedWeather = localStorage.getItem('cachedWeather');
      const cachedAdvisory = localStorage.getItem('cachedAdvisory');
      if (cachedWeather) setWeather(JSON.parse(cachedWeather));
      if (cachedAdvisory) setAdvisory(JSON.parse(cachedAdvisory));
    }
  };

  const generateAlerts = (crop, weather) => {
    const alertsList = [];
    
    if (weather.temperature > 35) {
      alertsList.push({
        type: 'warning',
        title: 'High Temperature Alert',
        message: `Temperatures are very high (${weather.temperature}°C). Consider providing shade or extra watering for your ${crop}.`,
        priority: 'high'
      });
    }

    if (weather.rainfall < 5 && weather.humidity < 40) {
      alertsList.push({
        type: 'drought',
        title: 'Drought Warning',
        message: `Low rainfall and humidity detected. Your ${crop} may need additional irrigation.`,
        priority: 'high'
      });
    }

    if (weather.humidity > 80) {
      alertsList.push({
        type: 'disease',
        title: 'Disease Risk Alert',
        message: `High humidity (${weather.humidity}%) increases disease risk for ${crop}. Monitor for fungal infections.`,
        priority: 'medium'
      });
    }

    if (weather.windSpeed > 15) {
      alertsList.push({
        type: 'wind',
        title: 'Strong Wind Warning',
        message: `Strong winds detected. Secure your crops and consider windbreaks.`,
        priority: 'medium'
      });
    }

    return alertsList;
  };

  const handleCropLocationSubmit = (selectedCrop, selectedLocation) => {
    setCrop(selectedCrop);
    setLocation(selectedLocation);
    // Stay on dashboard after selection
  };

  const handleChatMessage = async (message) => {
    return await getChatResponse(message, crop, location, weather, advisory);
  };

  const handleResetSelection = () => {
    setCrop(null);
    setLocation(null);
    setWeather(null);
    setAdvisory(null);
    setAlerts([]);
    setCurrentView('dashboard');
  };

  const handleNavigate = (view) => {
    if (view === 'homepage') {
      // Clear selection and navigate to homepage
      setCrop(null);
      setLocation(null);
      setWeather(null);
      setAdvisory(null);
      setAlerts([]);
      setCurrentView('homepage');
    } else {
      setCurrentView(view);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-primary-600 text-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {crop && location && currentView !== 'homepage' && (
                <button
                  onClick={() => setCurrentView('dashboard')}
                  className="flex items-center gap-1 px-2 py-1 hover:bg-primary-700 rounded transition-colors"
                  title="Go to Dashboard"
                  aria-label="Go to Dashboard"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span className="text-sm hidden sm:inline">Dashboard</span>
                </button>
              )}
              <h1 className="text-xl font-bold">🌾 Green Farm</h1>
            </div>
            <div className="flex items-center gap-2">
              <LanguageSwitcher />
              {isOffline && (
                <span className="text-xs bg-yellow-500 px-2 py-1 rounded">
                  Offline
                </span>
              )}
            </div>
          </div>
          {crop && location && (
            <div className="mt-2 text-sm text-primary-100">
              <span className="font-medium">{crop}</span>
              {' • '}
              <span>{location.name || location}</span>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-4 pb-24">
        {currentView === 'dashboard' ? (
          <Dashboard
            crop={crop}
            location={location}
            weather={weather}
            alerts={alerts}
            onNavigate={handleNavigate}
          />
        ) : currentView === 'homepage' ? (
          <CropLocationInput 
            onSubmit={handleCropLocationSubmit}
            onNavigateToAdvisory={() => setCurrentView('advisory')}
          />
        ) : currentView === 'advisory' ? (
          <>
            {/* Back to Dashboard Button */}
            <div className="mb-4">
              <button
                onClick={() => setCurrentView('dashboard')}
                className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Back to Dashboard</span>
              </button>
            </div>

            {/* Alerts */}
            {alerts.length > 0 && <AdvisoryAlerts alerts={alerts} />}

            {/* Weather Dashboard */}
            {weather && <WeatherDashboard weather={weather} crop={crop} />}

            {/* Advisory */}
            {advisory && (
              <div className="bg-white rounded-lg shadow-md p-4 mb-4">
                <h2 className="text-lg font-semibold mb-2 text-gray-800">
                  📋 Today's Advisory
                </h2>
                <div className="space-y-2 text-gray-700">
                  {advisory.recommendations.map((rec, idx) => (
                    <p key={idx} className="text-sm leading-relaxed">
                      {rec}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* Chat Interface */}
            <ChatInterface
              onSendMessage={handleChatMessage}
              crop={crop}
              location={location}
            />
          </>
        ) : currentView === 'emissions' ? (
          <>
            {/* Back to Dashboard Button */}
            <div className="mb-4">
              <button
                onClick={() => setCurrentView('dashboard')}
                className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Back to Dashboard</span>
              </button>
            </div>
            <EmissionCalculator currentCrop={crop} />
          </>
        ) : null}
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 text-center text-xs text-gray-600">
        <p>Green Farm • Climate-Aware Farming</p>
      </footer>
    </div>
  );
}

export default App;

