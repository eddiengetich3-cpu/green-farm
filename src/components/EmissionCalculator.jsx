import { useState, useEffect } from 'react';
import { Calculator, Leaf, TrendingDown } from 'lucide-react';
import { calculatePotentialReductions, DEFAULT_VALUES, loadCachedEmissionData, cacheEmissionData, saveHistoricalData } from '../services/emissionService';
import EmissionResults from './EmissionResults';

const CROPS = [
  'Maize', 'Rice', 'Wheat', 'Sorghum', 'Millet', 'Cassava',
  'Potato', 'Sweet Potato', 'Beans', 'Groundnut', 'Soybean',
  'Tomato', 'Onion', 'Cabbage', 'Banana', 'Coffee', 'Cotton'
];

const IRRIGATION_METHODS = [
  { value: 'diesel', label: 'Diesel Pump' },
  { value: 'solar', label: 'Solar Pump' },
  { value: 'manual', label: 'Manual/Hand Pump' },
  { value: 'none', label: 'No Irrigation' }
];

const TILLAGE_METHODS = [
  { value: 'conventional', label: 'Conventional Tillage' },
  { value: 'minimum', label: 'Minimum Tillage' },
  { value: 'no-till', label: 'No-Till' }
];

const FERTILIZER_TYPES = [
  { value: 'urea', label: 'Urea (46% N)', nitrogenContent: 0.46 },
  { value: 'ammonium_nitrate', label: 'Ammonium Nitrate (34% N)', nitrogenContent: 0.34 },
  { value: 'ammonium_sulfate', label: 'Ammonium Sulfate (21% N)', nitrogenContent: 0.21 },
  { value: 'dap', label: 'DAP - Diammonium Phosphate (18% N)', nitrogenContent: 0.18 },
  { value: 'npk_20_10_10', label: 'NPK 20-10-10 (20% N)', nitrogenContent: 0.20 },
  { value: 'npk_15_15_15', label: 'NPK 15-15-15 (15% N)', nitrogenContent: 0.15 },
  { value: 'npk_12_12_17', label: 'NPK 12-12-17 (12% N)', nitrogenContent: 0.12 },
  { value: 'organic_compost', label: 'Organic Compost/Manure (2-4% N)', nitrogenContent: 0.03 },
  { value: 'custom', label: 'Custom/Other', nitrogenContent: 0.20 } // Default to 20% if custom
];

function EmissionCalculator({ currentCrop }) {
  const [inputs, setInputs] = useState({
    cropType: currentCrop || DEFAULT_VALUES.cropType,
    farmSize: DEFAULT_VALUES.farmSize,
    fertilizerType: DEFAULT_VALUES.fertilizerType || 'urea',
    fertilizerUsage: DEFAULT_VALUES.fertilizerUsage,
    irrigationMethod: DEFAULT_VALUES.irrigationMethod,
    tillageMethod: DEFAULT_VALUES.tillageMethod,
    dieselUsage: null
  });

  const [results, setResults] = useState(null);
  const [showResults, setShowResults] = useState(false);

  // Load cached data on mount
  useEffect(() => {
    const cached = loadCachedEmissionData();
    if (cached && cached.inputs) {
      setInputs(cached.inputs);
      if (cached.results) {
        setResults(cached.results);
        setShowResults(true);
      }
    }
  }, []);

  // Update crop type if currentCrop changes
  useEffect(() => {
    if (currentCrop && currentCrop !== inputs.cropType) {
      setInputs(prev => ({ ...prev, cropType: currentCrop }));
    }
  }, [currentCrop]);

  const handleInputChange = (field, value) => {
    // Keep empty strings as empty strings for number fields
    setInputs(prev => ({
      ...prev,
      [field]: value
    }));
    // Hide results when inputs change
    setShowResults(false);
  };

  const handleCalculate = () => {
    const calculationResults = calculatePotentialReductions(inputs);
    setResults(calculationResults);
    setShowResults(true);
    
    // Cache the results
    cacheEmissionData(inputs, calculationResults);
    
    // Save to historical data
    saveHistoricalData(inputs, calculationResults);
  };

  const handleReset = () => {
    setInputs({
      cropType: currentCrop || DEFAULT_VALUES.cropType,
      farmSize: DEFAULT_VALUES.farmSize,
      fertilizerType: DEFAULT_VALUES.fertilizerType || 'urea',
      fertilizerUsage: DEFAULT_VALUES.fertilizerUsage,
      irrigationMethod: DEFAULT_VALUES.irrigationMethod,
      tillageMethod: DEFAULT_VALUES.tillageMethod,
      dieselUsage: null
    });
    setResults(null);
    setShowResults(false);
    localStorage.removeItem('emissionCalculatorCache');
  };

  const handleRecalculate = () => {
    // Reset inputs to empty/default values
    setInputs({
      cropType: currentCrop || DEFAULT_VALUES.cropType,
      farmSize: '',
      fertilizerType: DEFAULT_VALUES.fertilizerType || 'urea',
      fertilizerUsage: '',
      irrigationMethod: DEFAULT_VALUES.irrigationMethod,
      tillageMethod: DEFAULT_VALUES.tillageMethod,
      dieselUsage: null
    });
    setResults(null);
    setShowResults(false);
    // Clear cache so fresh calculation is needed
    localStorage.removeItem('emissionCalculatorCache');
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="flex items-center gap-2 mb-2">
          <Calculator className="w-6 h-6 text-primary-600" />
          <h2 className="text-xl font-bold text-gray-800">Emission Impact Calculator</h2>
        </div>
        <p className="text-sm text-gray-600">
          Calculate your farm's carbon footprint and discover ways to reduce emissions
        </p>
      </div>

      {!showResults ? (
        /* Input Form */
        <div className="bg-white rounded-lg shadow-md p-4 space-y-4">
          {/* Crop Type */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Crop Type
            </label>
            <select
              value={inputs.cropType}
              onChange={(e) => handleInputChange('cropType', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-800 bg-white"
            >
              {CROPS.map((crop) => (
                <option key={crop} value={crop}>
                  {crop}
                </option>
              ))}
            </select>
          </div>

          {/* Farm Size */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Farm Size (Hectares)
            </label>
            <input
              type="number"
              min="0.1"
              step="0.1"
              value={inputs.farmSize}
              onChange={(e) => handleInputChange('farmSize', parseFloat(e.target.value) || 0)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-800"
              placeholder="e.g., 1.5"
            />
          </div>

          {/* Fertilizer Type */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Fertilizer Type
            </label>
            <select
              value={inputs.fertilizerType}
              onChange={(e) => handleInputChange('fertilizerType', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-800 bg-white"
            >
              {FERTILIZER_TYPES.map((fertilizer) => (
                <option key={fertilizer.value} value={fertilizer.value}>
                  {fertilizer.label}
                </option>
              ))}
            </select>
          </div>

          {/* Fertilizer Usage */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Fertilizer Quantity (kg per season)
            </label>
            <input
              type="number"
              min="0"
              step="0.1"
              value={inputs.fertilizerUsage}
              onChange={(e) => handleInputChange('fertilizerUsage', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-800"
              placeholder="e.g., 50"
            />
            <p className="text-xs text-gray-500 mt-1">
              Total amount of fertilizer used per season
            </p>
            {inputs.fertilizerType && (
              <p className="text-xs text-primary-600 mt-1">
                Selected: {FERTILIZER_TYPES.find(f => f.value === inputs.fertilizerType)?.label}
              </p>
            )}
          </div>

          {/* Irrigation Method */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Irrigation Method
            </label>
            <select
              value={inputs.irrigationMethod}
              onChange={(e) => handleInputChange('irrigationMethod', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-800 bg-white"
            >
              {IRRIGATION_METHODS.map((method) => (
                <option key={method.value} value={method.value}>
                  {method.label}
                </option>
              ))}
            </select>
          </div>

          {/* Diesel Usage (only if diesel irrigation) */}
          {inputs.irrigationMethod === 'diesel' && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Diesel Usage (Liters per season) <span className="text-gray-500 font-normal">(Optional)</span>
              </label>
              <input
                type="number"
                min="0"
                step="1"
                value={inputs.dieselUsage || ''}
                onChange={(e) => handleInputChange('dieselUsage', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-800"
                placeholder="Auto-calculated if left empty"
              />
              <p className="text-xs text-gray-500 mt-1">
                Leave empty to auto-calculate based on farm size (~50L per hectare)
              </p>
            </div>
          )}

          {/* Tillage Method */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Tillage Method
            </label>
            <select
              value={inputs.tillageMethod}
              onChange={(e) => handleInputChange('tillageMethod', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-800 bg-white"
            >
              {TILLAGE_METHODS.map((method) => (
                <option key={method.value} value={method.value}>
                  {method.label}
                </option>
              ))}
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <button
              onClick={handleCalculate}
              className="flex-1 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
            >
              <Calculator className="w-5 h-5" />
              Calculate Emissions
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
            >
              Reset
            </button>
          </div>
        </div>
      ) : (
        /* Results Display */
        <EmissionResults
          results={results}
          inputs={inputs}
          onBack={() => setShowResults(false)}
          onRecalculate={handleRecalculate}
        />
      )}
    </div>
  );
}

export default EmissionCalculator;

