import { useState } from 'react';
import { MapPin, Sprout } from 'lucide-react';

const CROPS = [
  'Maize', 'Rice', 'Wheat', 'Sorghum', 'Millet', 'Cassava',
  'Potato', 'Sweet Potato', 'Beans', 'Groundnut', 'Soybean',
  'Tomato', 'Onion', 'Cabbage', 'Banana', 'Coffee', 'Cotton'
];

// Kenyan Counties with approximate coordinates (county headquarters)
const KENYAN_COUNTIES = [
  { name: 'Baringo', lat: 0.4667, lon: 35.9667 },
  { name: 'Bomet', lat: -0.7833, lon: 35.3333 },
  { name: 'Bungoma', lat: 0.5667, lon: 34.5667 },
  { name: 'Busia', lat: 0.4667, lon: 34.1167 },
  { name: 'Elgeyo-Marakwet', lat: 0.5167, lon: 35.2833 },
  { name: 'Embu', lat: -0.5333, lon: 37.4500 },
  { name: 'Garissa', lat: -0.4536, lon: 39.6400 },
  { name: 'Homa Bay', lat: -0.5167, lon: 34.4500 },
  { name: 'Isiolo', lat: 0.3500, lon: 37.5833 },
  { name: 'Kajiado', lat: -1.8500, lon: 36.7833 },
  { name: 'Kakamega', lat: 0.2833, lon: 34.7500 },
  { name: 'Kericho', lat: -0.3667, lon: 35.2833 },
  { name: 'Kiambu', lat: -1.0333, lon: 36.8667 },
  { name: 'Kilifi', lat: -3.6333, lon: 39.8500 },
  { name: 'Kirinyaga', lat: -0.5000, lon: 37.2833 },
  { name: 'Kisii', lat: -0.6833, lon: 34.7667 },
  { name: 'Kisumu', lat: -0.1000, lon: 34.7500 },
  { name: 'Kitui', lat: -1.3667, lon: 38.0167 },
  { name: 'Kwale', lat: -4.1833, lon: 39.4500 },
  { name: 'Laikipia', lat: 0.2000, lon: 36.7833 },
  { name: 'Lamu', lat: -2.2667, lon: 40.9000 },
  { name: 'Machakos', lat: -1.5167, lon: 37.2667 },
  { name: 'Makueni', lat: -1.8000, lon: 37.6167 },
  { name: 'Mandera', lat: 3.9333, lon: 41.8667 },
  { name: 'Marsabit', lat: 2.3333, lon: 37.9833 },
  { name: 'Meru', lat: 0.0500, lon: 37.6500 },
  { name: 'Migori', lat: -1.0667, lon: 34.4667 },
  { name: 'Mombasa', lat: -4.0500, lon: 39.6667 },
  { name: 'Murang\'a', lat: -0.7167, lon: 37.1500 },
  { name: 'Nairobi', lat: -1.2921, lon: 36.8219 },
  { name: 'Nakuru', lat: -0.3000, lon: 36.0667 },
  { name: 'Nandi', lat: 0.1833, lon: 35.1167 },
  { name: 'Narok', lat: -1.0833, lon: 35.8667 },
  { name: 'Nyamira', lat: -0.5667, lon: 34.9500 },
  { name: 'Nyandarua', lat: -0.3000, lon: 36.4000 },
  { name: 'Nyeri', lat: -0.4167, lon: 36.9500 },
  { name: 'Samburu', lat: 1.1667, lon: 36.7833 },
  { name: 'Siaya', lat: 0.0667, lon: 34.2833 },
  { name: 'Taita-Taveta', lat: -3.4000, lon: 38.3667 },
  { name: 'Tana River', lat: -1.5167, lon: 40.0167 },
  { name: 'Tharaka-Nithi', lat: -0.3333, lon: 37.6500 },
  { name: 'Trans-Nzoia', lat: 1.0167, lon: 35.0000 },
  { name: 'Turkana', lat: 3.1167, lon: 35.6000 },
  { name: 'Uasin Gishu', lat: 0.5167, lon: 35.2833 },
  { name: 'Vihiga', lat: 0.0833, lon: 34.7167 },
  { name: 'Wajir', lat: 1.7500, lon: 40.0667 },
  { name: 'West Pokot', lat: 1.5167, lon: 35.1167 },
];

function CropLocationInput({ onSubmit, onNavigateToAdvisory }) {
  const [selectedCrop, setSelectedCrop] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');

  const handleLocationSelect = (location) => {
    setSelectedLocation(location);
  };

  const handleSubmit = () => {
    if (!selectedCrop || !selectedLocation) {
      alert('Please select both crop and location');
      return;
    }
    onSubmit(selectedCrop, selectedLocation);
    // Navigate directly to advisory page
    if (onNavigateToAdvisory) {
      onNavigateToAdvisory();
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Get Started
          </h2>
          <p className="text-gray-600 text-sm">
            Tell us about your farm to receive personalized advice
          </p>
        </div>

        {/* Crop Selection */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <Sprout className="w-4 h-4" />
            Select Your Crop
          </label>
          <select
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-800 bg-white"
          >
            <option value="">Choose a crop...</option>
            {CROPS.map((crop) => (
              <option key={crop} value={crop}>
                {crop}
              </option>
            ))}
          </select>
        </div>

        {/* Location Selection */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <MapPin className="w-4 h-4" />
            Select Your Location
          </label>
          
          <div className="space-y-2">
            <select
              value={selectedLocation?.name || ''}
              onChange={(e) => {
                if (e.target.value) {
                  const loc = KENYAN_COUNTIES.find(l => l.name === e.target.value);
                  handleLocationSelect(loc);
                } else {
                  setSelectedLocation('');
                }
              }}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-800 bg-white"
            >
              <option value="">Choose your county...</option>
              {KENYAN_COUNTIES.map((county) => (
                <option key={county.name} value={county.name}>
                  {county.name} County
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={!selectedCrop || !selectedLocation}
          className="w-full py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Get My Advisory
        </button>
      </div>
    </div>
  );
}

export default CropLocationInput;

