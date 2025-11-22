// Chat service for generating AI-like responses to farmer questions
// Uses OpenRouter API if available, otherwise falls back to rule-based system

const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

// Call OpenRouter API for real AI responses
const callOpenRouterAPI = async (message, crop, location, weather, advisory) => {
  const apiKey = OPENROUTER_API_KEY?.trim();
  if (!apiKey || apiKey === 'your_openrouter_api_key_here' || apiKey === '') {
    console.log('Using rule-based chat (no OpenRouter API key)');
    return null; // Fall back to rule-based
  }

  try {
    const context = `You are an AI farming advisor helping a farmer in ${location?.name || location || 'Kenya'} County. 
    The farmer is growing ${crop || 'crops'}. 
    ${weather ? `Current weather: ${weather.temperature}°C, ${weather.humidity}% humidity, ${weather.rainfall}mm rainfall.` : ''}
    ${advisory ? `Recent advisory: ${advisory.recommendations?.join('. ')}` : ''}
    
    Provide helpful, practical farming advice in simple language (grade 4-6 reading level). 
    Be concise and actionable. Focus on sustainable farming practices.`;

    const response = await fetch(OPENROUTER_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': window.location.origin,
        'X-Title': 'Green Farm'
      },
      body: JSON.stringify({
        model: 'openai/gpt-3.5-turbo', // You can change this to other models
        messages: [
          {
            role: 'system',
            content: context
          },
          {
            role: 'user',
            content: message
          }
        ],
        temperature: 0.7,
        max_tokens: 300
      })
    });

    if (!response.ok) {
      throw new Error('OpenRouter API error');
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || null;
  } catch (error) {
    console.error('Error calling OpenRouter API:', error);
    return null; // Fall back to rule-based
  }
};

export const getChatResponse = async (message, crop, location, weather, advisory) => {
  // Try OpenRouter API first if key is available
  const aiResponse = await callOpenRouterAPI(message, crop, location, weather, advisory);
  if (aiResponse) {
    return aiResponse;
  }

  // Fall back to rule-based system
  await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));

  const messageLower = message.toLowerCase();
  const cropLower = crop?.toLowerCase() || '';

  // Planting questions
  if (messageLower.includes('plant') || messageLower.includes('when to plant') || messageLower.includes('planting time')) {
    if (weather) {
      if (weather.rainfall > 5 && weather.temperature > 18 && weather.temperature < 30) {
        return `Good time to plant ${crop}! Current weather conditions (${weather.temperature}°C, ${weather.rainfall}mm rain) are favorable. The soil should be moist but not waterlogged.`;
      } else if (weather.rainfall < 5) {
        return `Wait for better rainfall conditions before planting ${crop}. Current rainfall is low (${weather.rainfall}mm). Consider waiting for the rainy season or ensure irrigation is available.`;
      } else {
        return `Current conditions may not be ideal for planting ${crop}. Temperature is ${weather.temperature}°C. Consider waiting for more favorable weather.`;
      }
    }
    return `The best time to plant ${crop} depends on your region's rainy season. Generally, plant when soil is moist and temperatures are moderate (18-28°C).`;
  }

  // Watering questions
  if (messageLower.includes('water') || messageLower.includes('irrigation') || messageLower.includes('how much water')) {
    if (weather) {
      if (weather.rainfall < 5 && weather.humidity < 50) {
        return `Your ${crop} needs watering. With low rainfall (${weather.rainfall}mm) and low humidity (${weather.humidity}%), water deeply 2-3 times per week. Water early morning or evening to reduce evaporation.`;
      } else if (weather.rainfall > 10) {
        return `Good rainfall (${weather.rainfall}mm) means less need for irrigation. Monitor soil moisture and only water if the top 2-3cm of soil feels dry.`;
      } else {
        return `Moderate rainfall conditions. Water your ${crop} when the top layer of soil feels dry. Generally, 1-2 times per week should be sufficient.`;
      }
    }
    return `Water ${crop} when the top 2-3cm of soil is dry. Deep watering 2-3 times per week is usually better than frequent shallow watering.`;
  }

  // Pest questions
  if (messageLower.includes('pest') || messageLower.includes('insect') || messageLower.includes('bug')) {
    if (weather && weather.humidity > 75) {
      return `High humidity (${weather.humidity}%) can increase pest activity. Monitor your ${crop} closely for signs of pests. Common pests include aphids, caterpillars, and beetles. Use organic pesticides if needed, and practice crop rotation.`;
    }
    return `Common pests for ${crop} include aphids, caterpillars, and beetles. Monitor regularly. Early detection is key. Use organic pesticides and practice good field hygiene. Remove affected plants promptly.`;
  }

  // Disease questions
  if (messageLower.includes('disease') || messageLower.includes('sick') || messageLower.includes('fungus') || messageLower.includes('blight')) {
    if (weather && weather.humidity > 70) {
      return `High humidity (${weather.humidity}%) increases disease risk for ${crop}. Watch for fungal diseases like blight, rust, or mildew. Ensure good air circulation, avoid overhead watering, and use fungicides preventively if needed.`;
    }
    return `To prevent diseases in ${crop}: ensure good spacing for air flow, avoid overhead watering, practice crop rotation, and remove diseased plants immediately. Common diseases include blight, rust, and powdery mildew.`;
  }

  // Weather questions
  if (messageLower.includes('weather') || messageLower.includes('temperature') || messageLower.includes('rain')) {
    if (weather) {
      return `Current weather: ${weather.temperature}°C, ${weather.humidity}% humidity, ${weather.rainfall}mm rainfall, ${weather.windSpeed} km/h wind. Condition: ${weather.condition}. These conditions are ${weather.temperature > 30 || weather.temperature < 15 ? 'challenging' : 'favorable'} for ${crop}.`;
    }
    return `I need your location to provide accurate weather information. Please make sure you've selected your location in the app.`;
  }

  // Harvest questions
  if (messageLower.includes('harvest') || messageLower.includes('when to harvest') || messageLower.includes('ready')) {
    return `Harvest ${crop} when it reaches maturity. Signs include: color change, firmness, and size. For most crops, harvest in the morning when temperatures are cooler. Avoid harvesting during or right after heavy rain.`;
  }

  // Fertilizer questions
  if (messageLower.includes('fertilizer') || messageLower.includes('fertilize') || messageLower.includes('nutrient')) {
    return `For ${crop}, use balanced fertilizer (NPK) according to soil test results. Apply fertilizer at planting and during key growth stages. Organic options like compost and manure are also excellent. Avoid over-fertilizing as it can harm plants.`;
  }

  // Soil questions
  if (messageLower.includes('soil') || messageLower.includes('dirt')) {
    return `Good soil for ${crop} should be well-drained, rich in organic matter, and have proper pH (usually 6.0-7.0). Test your soil regularly. Add compost or organic matter to improve soil health.`;
  }

  // General crop care
  if (messageLower.includes('care') || messageLower.includes('grow') || messageLower.includes('maintain')) {
    return `To care for ${crop}: ${weather ? `monitor weather conditions (currently ${weather.temperature}°C), ` : ''}water appropriately, control weeds, monitor for pests and diseases, and provide proper nutrition. Regular monitoring is key to successful farming.`;
  }

  // Default response
  return `I understand you're asking about ${crop}. Could you be more specific? I can help with planting times, watering, pests, diseases, weather, harvesting, and general crop care. Try asking: "When should I plant?" or "How much water do I need?"`;
};

