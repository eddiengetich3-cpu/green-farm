# Emission Impact Calculator

## Overview

The Emission Impact Calculator is an integrated feature in the AI Farmer Advisor app that helps farmers estimate their carbon footprint and discover ways to reduce emissions through sustainable farming practices.

## Features

### 1. User Inputs
- **Crop Type**: Select from 17+ common crops
- **Farm Size**: Input in hectares (with decimal support)
- **Fertilizer Usage**: Kilograms of nitrogen fertilizer per season
- **Irrigation Method**: 
  - Diesel Pump
  - Solar Pump
  - Manual/Hand Pump
  - No Irrigation
- **Tillage Method**:
  - Conventional Tillage
  - Minimum Tillage
  - No-Till
- **Diesel Usage** (optional): Liters per season (auto-calculated if not provided)

### 2. Emission Calculation Logic

The calculator uses standardized emission factors:

- **Nitrogen Fertilizer**: 5.7 kg CO₂e per kg of fertilizer
- **Diesel Irrigation**: 2.68 kg CO₂e per liter of diesel
- **Tillage Reductions**:
  - No-Till: 30% reduction
  - Minimum Tillage: 10% reduction
  - Conventional: No reduction
- **Irrigation Reductions**:
  - Solar: 90% reduction vs diesel
  - Manual/None: No emissions
- **Base Emissions**: 200 kg CO₂e per hectare per season (soil disturbance)

### 3. Emission Reduction Recommendations

The calculator provides personalized recommendations:

1. **Fertilizer Reduction**: Suggests reducing fertilizer by 15% when usage is high
2. **Solar Irrigation**: Recommends switching from diesel to solar (90% reduction)
3. **Tillage Practices**: Suggests minimum or no-till adoption

Recommendations are sorted by potential savings (highest first).

### 4. Results Display

The results screen shows:

- **Current Estimated Emissions**: Total CO₂e per season with breakdown
- **Potential Emission Reduction**: Total possible savings
- **Reduction Percentage**: Visual progress bar
- **Recommended Changes**: Actionable recommendations with savings per action
- **Emission Breakdown**: Fertilizer, irrigation, and tillage contributions

### 5. Offline Support

- **Input Caching**: User inputs are saved to localStorage
- **Result Caching**: Calculation results are cached for offline access
- **Auto-Load**: Cached data loads automatically on component mount
- **Works Offline**: Calculator functions completely offline

## Usage

1. **Access**: After selecting crop and location, click the "Emissions" tab
2. **Fill Form**: Enter your farming practices (defaults are pre-filled)
3. **Calculate**: Click "Calculate Emissions" button
4. **Review Results**: See current emissions and recommendations
5. **Edit**: Click "Edit Inputs" to modify and recalculate

## Technical Implementation

### Files Created

- `src/services/emissionService.js` - Calculation logic and multipliers
- `src/components/EmissionCalculator.jsx` - Input form component
- `src/components/EmissionResults.jsx` - Results display component

### Integration

- Added tab navigation in `src/App.jsx`
- Calculator accessible via "Emissions" tab
- Crop type auto-populates from main selection
- Offline caching via localStorage

## Calculation Example

**Input:**
- Crop: Maize
- Farm Size: 2 hectares
- Fertilizer: 100 kg
- Irrigation: Diesel Pump
- Tillage: Conventional

**Calculation:**
- Fertilizer: 100 kg × 5.7 = 570 kg CO₂e
- Irrigation: 2 ha × 50 L/ha × 2.68 = 268 kg CO₂e
- Tillage: 2 ha × 200 kg/ha × 1.0 = 400 kg CO₂e
- **Total: 1,238 kg CO₂e**

**Recommendations:**
- Switch to Solar: Save ~241 kg CO₂e
- Reduce Fertilizer 15%: Save ~85 kg CO₂e
- Adopt No-Till: Save ~120 kg CO₂e
- **Total Potential Savings: ~446 kg CO₂e (36%)**

## Mobile Optimization

- Touch-friendly form inputs
- Large buttons for easy tapping
- Responsive layout for all screen sizes
- Fast calculation (client-side, no API calls)
- Works on 2G speeds

## Future Enhancements

- Historical tracking of emissions over seasons
- Comparison with regional averages
- Export results as PDF
- Integration with advisory recommendations
- Carbon credit estimation

