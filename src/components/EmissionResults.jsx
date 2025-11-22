import { ArrowLeft, TrendingDown, Leaf, CheckCircle } from 'lucide-react';
import { EmissionPieChart, EmissionBarChart, EmissionTrendChart } from './EmissionCharts';
import { getHistoricalData, clearHistoricalData } from '../services/emissionService';
import { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';

function EmissionResults({ results, inputs, onBack, onRecalculate }) {
  const [historicalData, setHistoricalData] = useState([]);

  useEffect(() => {
    // Load historical data for trend chart
    const historical = getHistoricalData();
    setHistoricalData(historical);
  }, []);

  if (!results) return null;

  const reductionPercentage = results.potentialSavings > 0
    ? Math.round((results.potentialSavings / results.currentEmissions) * 100)
    : 0;

  const getRecommendationIcon = (type) => {
    switch (type) {
      case 'fertilizer':
        return '🌱';
      case 'irrigation':
        return '☀️';
      case 'tillage':
        return '🌾';
      default:
        return '💡';
    }
  };

  const getRecommendationColor = (type) => {
    switch (type) {
      case 'fertilizer':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'irrigation':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'tillage':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  return (
    <div className="space-y-4">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Edit Inputs</span>
      </button>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Pie Chart */}
        <EmissionPieChart breakdown={results.breakdown} />
        
        {/* Bar Chart */}
        <EmissionBarChart
          currentEmissions={results.currentEmissions}
          potentialSavings={results.potentialSavings}
        />
      </div>

      {/* Current Emissions Card */}
      <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-red-500">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-800">Current Estimated Emissions</h3>
          <Leaf className="w-6 h-6 text-red-500" />
        </div>
        <div className="text-3xl font-bold text-red-600 mb-1">
          {results.currentEmissions.toLocaleString()} kg CO₂e
        </div>
        <p className="text-sm text-gray-600">per season</p>
      </div>

      {/* Potential Savings Card */}
      {results.potentialSavings > 0 && (
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg shadow-md p-4 border-2 border-green-300">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-6 h-6 text-green-600" />
            <h3 className="text-lg font-semibold text-green-800">Potential Emission Reduction</h3>
          </div>
          <div className="text-3xl font-bold text-green-700 mb-1">
            {results.potentialSavings.toLocaleString()} kg CO₂e
          </div>
          <p className="text-sm text-green-700">
            {reductionPercentage}% reduction possible
          </p>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="w-full bg-green-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-green-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(reductionPercentage, 100)}%` }}
              ></div>
            </div>
            <p className="text-xs text-green-700 mt-1 text-center">
              You could reduce emissions by {reductionPercentage}%
            </p>
          </div>
        </div>
      )}

      {/* Recommendations */}
      {results.recommendations.length > 0 ? (
        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-primary-600" />
            Recommended Changes
          </h3>
          <div className="space-y-3">
            {results.recommendations.map((rec, idx) => (
              <div
                key={idx}
                className={`rounded-lg border-2 p-3 ${getRecommendationColor(rec.type)}`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{getRecommendationIcon(rec.type)}</span>
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm mb-1">{rec.title}</h4>
                    <p className="text-xs mb-2 leading-relaxed">{rec.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium">Potential Savings:</span>
                      <span className="text-sm font-bold">
                        {rec.potentialSavings.toLocaleString()} kg CO₂e
                      </span>
                    </div>
                    <div className="mt-2 pt-2 border-t border-current border-opacity-20">
                      <p className="text-xs font-medium">Action: {rec.action}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-green-50 rounded-lg shadow-md p-4 border-2 border-green-200">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <h3 className="text-lg font-semibold text-green-800">Great Job!</h3>
          </div>
          <p className="text-sm text-green-700">
            Your current farming practices are already optimized for low emissions. 
            Keep up the sustainable farming!
          </p>
        </div>
      )}

      {/* Historical Trend Chart */}
      <div className="relative">
        <EmissionTrendChart historicalData={historicalData} />
        {historicalData.length > 0 && (
          <button
            onClick={() => {
              if (window.confirm('Clear all historical data? This cannot be undone.')) {
                clearHistoricalData();
                setHistoricalData([]);
              }
            }}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-500 transition-colors"
            title="Clear historical data"
            aria-label="Clear historical data"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Recalculate Button */}
      <button
        onClick={onRecalculate}
        className="w-full py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
      >
        Calculate New Emissions
      </button>

      {/* Info Footer */}
      <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-600">
        <p className="font-semibold mb-1">About this calculation:</p>
        <ul className="list-disc list-inside space-y-1 text-gray-500">
          <li>Based on standard emission factors for agricultural practices</li>
          <li>Estimates may vary based on local conditions</li>
          <li>Results are per season (typically 3-6 months)</li>
        </ul>
      </div>
    </div>
  );
}

export default EmissionResults;

