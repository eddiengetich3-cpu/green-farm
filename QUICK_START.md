# Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open in Browser
Navigate to `http://localhost:3000`

That's it! The app will work with demo weather data. No API keys needed for basic functionality.

## 📱 Features to Try

1. **Select Crop & Location**: Choose a crop (e.g., Maize) and location (e.g., Nairobi, Kenya)
2. **View Weather**: See current weather conditions and insights
3. **Read Advisory**: Get personalized farming recommendations
4. **Check Alerts**: Review climate warnings if conditions are extreme
5. **Ask Questions**: Use the chat to ask farming questions like:
   - "When should I plant?"
   - "How much water do I need?"
   - "What pests should I watch for?"

## 🌐 Language Support

Click the globe icon in the header to switch between:
- English
- Kiswahili (Swahili)

## 📴 Offline Mode

The app works offline! To test:
1. Open the app
2. Open browser DevTools (F12)
3. Go to Network tab
4. Select "Offline"
5. The app continues working with cached data

## 🔧 Optional: Weather API

For real weather data:
1. Get free API key from [OpenWeatherMap](https://openweathermap.org/api)
2. Create `.env` file:
   ```
   VITE_WEATHER_API_KEY=your_key_here
   ```
3. Restart dev server

## 📦 Build for Production

```bash
npm run build
```

Deploy the `dist` folder to any static hosting service.

## 🎯 Key Features

✅ Mobile-first responsive design
✅ Offline-first with service worker
✅ Climate-aware advisory system
✅ AI-powered chat interface
✅ Multilingual support
✅ Smart weather alerts
✅ Fast loading (<4 seconds)

## 📖 More Information

See `README.md` for detailed documentation and `SETUP.md` for advanced setup.

