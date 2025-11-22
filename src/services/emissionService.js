// Emission Impact Calculator Service
// Calculates CO2e emissions based on farming practices

// Emission multipliers (kg CO2e per unit)
export const EMISSION_MULTIPLIERS = {
  // Fertilizer emissions (kg CO2e per kg of fertilizer)
  nitrogenFertilizer: 5.7,
  
  // Irrigation emissions (kg CO2e per liter of diesel)
  dieselIrrigation: 2.68,
  
  // Tillage reduction factors
  tillageReduction: {
    'no-till': 0.30,      // 30% reduction
    'minimum': 0.10,      // 10% reduction
    'conventional': 0     // No reduction
  },
  
  // Irrigation method factors
  irrigationReduction: {
    'solar': 0.90,        // 90% reduction vs diesel
    'manual': 1.0,        // No emissions
    'none': 1.0,          // No emissions
    'diesel': 0           // Baseline (no reduction)
  },
  
  // Base emissions per hectare (from soil disturbance, etc.)
  baseEmissionPerHectare: 200, // kg CO2e per hectare per season
};

// Fertilizer types with nitrogen content
export const FERTILIZER_TYPES = {
  'urea': 0.46,                    // 46% N
  'ammonium_nitrate': 0.34,         // 34% N
  'ammonium_sulfate': 0.21,         // 21% N
  'dap': 0.18,                      // 18% N
  'npk_20_10_10': 0.20,            // 20% N
  'npk_15_15_15': 0.15,            // 15% N
  'npk_12_12_17': 0.12,            // 12% N
  'organic_compost': 0.03,          // 2-4% N (average 3%)
  'custom': 0.20                    // Default 20% for custom
};

// Default values for quick start
export const DEFAULT_VALUES = {
  cropType: 'Maize',
  farmSize: 1, // hectares
  fertilizerType: 'urea',
  fertilizerUsage: 50, // kg per season
  irrigationMethod: 'diesel',
  tillageMethod: 'conventional',
};

// Calculate total emissions
export const calculateEmissions = (inputs) => {
  const {
    cropType,
    farmSize,
    fertilizerType = 'urea',
    fertilizerUsage,
    irrigationMethod,
    tillageMethod,
    dieselUsage = null // Optional: liters of diesel if diesel irrigation
  } = inputs;

  let totalEmissions = 0;

  // Convert empty strings to 0 for calculations
  const farmSizeNum = farmSize === '' || farmSize === null ? 0 : Number(farmSize);
  const fertilizerUsageNum = fertilizerUsage === '' || fertilizerUsage === null ? 0 : Number(fertilizerUsage);
  const dieselUsageNum = dieselUsage === '' || dieselUsage === null ? null : Number(dieselUsage);

  // 1. Fertilizer emissions
  // Get nitrogen content percentage for selected fertilizer type
  const nitrogenContent = FERTILIZER_TYPES[fertilizerType] || FERTILIZER_TYPES['urea'];
  // Calculate actual nitrogen amount (kg of fertilizer * nitrogen content)
  const nitrogenAmount = fertilizerUsageNum * nitrogenContent;
  // Calculate emissions based on nitrogen amount (5.7 kg CO2e per kg of nitrogen)
  const fertilizerEmissions = nitrogenAmount * EMISSION_MULTIPLIERS.nitrogenFertilizer;
  totalEmissions += fertilizerEmissions;

  // 2. Irrigation emissions
  let irrigationEmissions = 0;
  if (irrigationMethod === 'diesel') {
    // Estimate diesel usage if not provided: ~50 liters per hectare per season
    const dieselLiters = dieselUsageNum !== null ? dieselUsageNum : (farmSizeNum * 50);
    irrigationEmissions = dieselLiters * EMISSION_MULTIPLIERS.dieselIrrigation;
  }
  totalEmissions += irrigationEmissions;

  // 3. Tillage emissions (base emissions with reduction factor)
  const tillageReduction = EMISSION_MULTIPLIERS.tillageReduction[tillageMethod] || 0;
  const baseTillageEmissions = EMISSION_MULTIPLIERS.baseEmissionPerHectare * farmSizeNum;
  const tillageEmissions = baseTillageEmissions * (1 - tillageReduction);
  totalEmissions += tillageEmissions;

  return {
    total: Math.round(totalEmissions * 10) / 10, // Round to 1 decimal
    breakdown: {
      fertilizer: Math.round(fertilizerEmissions * 10) / 10,
      irrigation: Math.round(irrigationEmissions * 10) / 10,
      tillage: Math.round(tillageEmissions * 10) / 10,
    }
  };
};

// Calculate potential emission reductions
export const calculatePotentialReductions = (currentInputs) => {
  const currentEmissions = calculateEmissions(currentInputs);
  const recommendations = [];
  let potentialSavings = 0;

  // Recommendation 1: Reduce fertilizer usage by 10-20%
  const fertilizerUsageNum = currentInputs.fertilizerUsage === '' || currentInputs.fertilizerUsage === null ? 0 : Number(currentInputs.fertilizerUsage);
  if (fertilizerUsageNum > 30) {
    const reducedFertilizer = fertilizerUsageNum * 0.85; // 15% reduction
    const newInputs = { ...currentInputs, fertilizerUsage: reducedFertilizer };
    const newEmissions = calculateEmissions(newInputs);
    const savings = currentEmissions.total - newEmissions.total;
    
    if (savings > 0) {
      recommendations.push({
        type: 'fertilizer',
        title: 'Reduce Fertilizer Usage',
        description: `Reduce fertilizer by 15% (from ${fertilizerUsageNum}kg to ${Math.round(reducedFertilizer)}kg per season)`,
        potentialSavings: Math.round(savings * 10) / 10,
        action: `Reduce fertilizer by ${Math.round((fertilizerUsageNum - reducedFertilizer) * 10) / 10} kg`
      });
      potentialSavings += savings;
    }
  }
  
  // Recommendation: Switch to organic/compost fertilizer (if using synthetic)
  if (currentInputs.fertilizerType && currentInputs.fertilizerType !== 'organic_compost' && fertilizerUsageNum > 0) {
    const organicInputs = { ...currentInputs, fertilizerType: 'organic_compost' };
    const organicEmissions = calculateEmissions(organicInputs);
    const savings = currentEmissions.total - organicEmissions.total;
    
    if (savings > 0) {
      recommendations.push({
        type: 'fertilizer',
        title: 'Switch to Organic Fertilizer',
        description: 'Consider using organic compost/manure instead of synthetic fertilizer for lower emissions',
        potentialSavings: Math.round(savings * 10) / 10,
        action: 'Switch to organic compost/manure'
      });
      potentialSavings += savings;
    }
  }

  // Recommendation 2: Switch to solar irrigation
  if (currentInputs.irrigationMethod === 'diesel') {
    const newInputs = { ...currentInputs, irrigationMethod: 'solar' };
    const newEmissions = calculateEmissions(newInputs);
    const savings = currentEmissions.total - newEmissions.total;
    
    if (savings > 0) {
      recommendations.push({
        type: 'irrigation',
        title: 'Switch to Solar Irrigation',
        description: 'Switch from diesel pump to solar-powered irrigation system',
        potentialSavings: Math.round(savings * 10) / 10,
        action: 'Change irrigation method to solar'
      });
      potentialSavings += savings;
    }
  }

  // Recommendation 3: Adopt no-till or minimum tillage
  if (currentInputs.tillageMethod === 'conventional') {
    // Suggest minimum tillage first (easier transition)
    const newInputs = { ...currentInputs, tillageMethod: 'minimum' };
    const newEmissions = calculateEmissions(newInputs);
    const savings = currentEmissions.total - newEmissions.total;
    
    if (savings > 0) {
      recommendations.push({
        type: 'tillage',
        title: 'Adopt Minimum Tillage',
        description: 'Switch from conventional to minimum tillage practices',
        potentialSavings: Math.round(savings * 10) / 10,
        action: 'Adopt minimum tillage'
      });
      potentialSavings += savings;
    }

    // Also suggest no-till for maximum savings
    const noTillInputs = { ...currentInputs, tillageMethod: 'no-till' };
    const noTillEmissions = calculateEmissions(noTillInputs);
    const noTillSavings = currentEmissions.total - noTillEmissions.total;
    
    if (noTillSavings > savings) {
      recommendations.push({
        type: 'tillage',
        title: 'Adopt No-Till Farming',
        description: 'Switch to no-till farming for maximum emission reduction',
        potentialSavings: Math.round(noTillSavings * 10) / 10,
        action: 'Adopt no-till farming'
      });
    }
  }

  // Sort recommendations by potential savings (highest first)
  recommendations.sort((a, b) => b.potentialSavings - a.potentialSavings);

  return {
    currentEmissions: currentEmissions.total,
    potentialSavings: Math.round(potentialSavings * 10) / 10,
    recommendations,
    breakdown: currentEmissions.breakdown
  };
};

// Cache emission calculation data
export const cacheEmissionData = (inputs, results) => {
  try {
    const cacheData = {
      inputs,
      results,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('emissionCalculatorCache', JSON.stringify(cacheData));
  } catch (error) {
    console.error('Error caching emission data:', error);
  }
};

// Load cached emission data
export const loadCachedEmissionData = () => {
  try {
    const cached = localStorage.getItem('emissionCalculatorCache');
    if (cached) {
      return JSON.parse(cached);
    }
  } catch (error) {
    console.error('Error loading cached emission data:', error);
  }
  return null;
};

// Historical data tracking
export const saveHistoricalData = (inputs, results) => {
  try {
    const historical = getHistoricalData();
    const newEntry = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleDateString(),
      inputs,
      results: {
        currentEmissions: results.currentEmissions,
        potentialSavings: results.potentialSavings,
        breakdown: results.breakdown
      }
    };
    
    historical.push(newEntry);
    
    // Keep only last 12 entries (1 year if monthly)
    const trimmed = historical.slice(-12);
    localStorage.setItem('emissionHistoricalData', JSON.stringify(trimmed));
    return newEntry;
  } catch (error) {
    console.error('Error saving historical data:', error);
    return null;
  }
};

// Get historical data
export const getHistoricalData = () => {
  try {
    const historical = localStorage.getItem('emissionHistoricalData');
    if (historical) {
      return JSON.parse(historical);
    }
  } catch (error) {
    console.error('Error loading historical data:', error);
  }
  return [];
};

// Clear historical data
export const clearHistoricalData = () => {
  try {
    localStorage.removeItem('emissionHistoricalData');
  } catch (error) {
    console.error('Error clearing historical data:', error);
  }
};

