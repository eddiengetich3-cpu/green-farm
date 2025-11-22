import { Home, Cloud, Calculator, TrendingUp, AlertTriangle, Leaf } from 'lucide-react';

function Dashboard({ crop, location, weather, alerts, onNavigate }) {
  const alertCount = alerts?.length || 0;
  const hasAlerts = alertCount > 0;

  return (
    <div className="space-y-4">

      {/* Quick Stats */}
      {weather && (
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-600">Temperature</p>
                <p className="text-2xl font-bold text-gray-800">{weather.temperature}°C</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-600">Rainfall</p>
                <p className="text-2xl font-bold text-gray-800">{weather.rainfall}mm</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Cloud className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Alerts Banner */}
      {hasAlerts && (
        <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4 flex items-center gap-3">
          <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0" />
          <div className="flex-1">
            <p className="font-semibold text-yellow-800">
              {alertCount} Alert{alertCount > 1 ? 's' : ''} Available
            </p>
            <p className="text-sm text-yellow-700">Check your advisory for important updates</p>
          </div>
        </div>
      )}

      {/* Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Homepage Card */}
        <button
          onClick={() => onNavigate('homepage')}
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow text-left group border-2 border-transparent hover:border-primary-200"
        >
          <div className="flex items-center gap-4 mb-3">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center group-hover:bg-primary-200 transition-colors">
              <Home className="w-6 h-6 text-primary-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800">Homepage</h3>
              <p className="text-xs text-gray-500">Crop & Location</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-2">
            Change your crop selection or update your farm location
          </p>
          {crop && location && (
            <div className="mt-3 pt-3 border-t border-gray-100">
              <p className="text-xs text-gray-500">
                Current: <span className="font-medium text-gray-700">{crop}</span> in{' '}
                <span className="font-medium text-gray-700">{location.name || location} County</span>
              </p>
            </div>
          )}
        </button>

        {/* Advisory Card */}
        <button
          onClick={() => onNavigate('advisory')}
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow text-left group"
        >
          <div className="flex items-center gap-4 mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
              <Cloud className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Advisory</h3>
              <p className="text-xs text-gray-500">Weather & Guidance</p>
            </div>
          </div>
          <p className="text-sm text-gray-600">
            View weather conditions, get farming advice, and chat with AI advisor
          </p>
          {hasAlerts && (
            <div className="mt-2 inline-flex items-center gap-1 text-xs text-yellow-600 font-medium">
              <AlertTriangle className="w-3 h-3" />
              {alertCount} alert{alertCount > 1 ? 's' : ''}
            </div>
          )}
        </button>

        {/* Emissions Card */}
        <button
          onClick={() => onNavigate('emissions')}
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow text-left group"
        >
          <div className="flex items-center gap-4 mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
              <Calculator className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Emissions</h3>
              <p className="text-xs text-gray-500">Carbon Calculator</p>
            </div>
          </div>
          <p className="text-sm text-gray-600">
            Calculate your farm's carbon footprint and find ways to reduce emissions
          </p>
        </button>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-md p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onNavigate('advisory')}
            className="px-4 py-2 bg-primary-50 text-primary-700 rounded-lg hover:bg-primary-100 text-sm font-medium transition-colors"
          >
            View Weather
          </button>
          <button
            onClick={() => onNavigate('emissions')}
            className="px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 text-sm font-medium transition-colors"
          >
            Calculate Emissions
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

