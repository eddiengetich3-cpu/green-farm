# AI Farmer Advisor

An intelligent mobile-first tool that provides farmers with personalized, climate-aware guidance to improve decision-making and reduce crop losses.

## Features

- 🌾 **Crop & Location Selection**: Easy input for crop type and location
- 🌤️ **Weather Integration**: Real-time weather data with localized insights
- 💬 **AI Chat Interface**: Natural language Q&A for farming questions
- 📱 **Offline-First**: Works with low connectivity using cached data
- 🚨 **Smart Alerts**: Climate-based warnings for extreme weather conditions
- 📊 **Personalized Advisory**: Crop-specific recommendations based on weather

## Technology Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **PWA** - Progressive Web App with offline support
- **OpenWeatherMap API** - Weather data (optional, works with demo data)

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd "Hackathon V2"
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Set up weather API:
   - Get a free API key from [OpenWeatherMap](https://openweathermap.org/api)
   - Create a `.env` file in the root directory:
   ```
   VITE_WEATHER_API_KEY=your_api_key_here
   ```
   - Note: The app works without an API key using demo data

4. Start the development server:
```bash
npm run dev
```

5. Open your browser to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory. You can preview the production build with:

```bash
npm run preview
```

## Usage

1. **Select Crop & Location**: Choose your crop type and location from the initial screen
2. **View Weather Dashboard**: See current weather conditions and insights
3. **Read Advisory**: Get personalized recommendations based on weather and crop
4. **Check Alerts**: Review any climate warnings or important notices
5. **Ask Questions**: Use the chat interface to ask specific farming questions

## Offline Support

The app is designed to work offline:
- Weather data is cached for offline access
- Advisory recommendations are stored locally
- Service worker enables offline functionality
- Works on 2G speeds with optimized loading

## Project Structure

```
├── src/
│   ├── components/          # React components
│   │   ├── CropLocationInput.jsx
│   │   ├── WeatherDashboard.jsx
│   │   ├── ChatInterface.jsx
│   │   └── AdvisoryAlerts.jsx
│   ├── services/           # Business logic
│   │   ├── weatherService.js
│   │   └── chatService.js
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── index.html
├── vite.config.js          # Vite configuration
└── package.json
```

## Features in Detail

### Climate-Based Advisory
- Temperature-based recommendations
- Rainfall and irrigation guidance
- Humidity and disease risk alerts
- Crop-specific advice

### Chat Interface
- Natural language processing
- Context-aware responses
- Quick question buttons
- Offline-capable

### Mobile-First Design
- Responsive layout for all screen sizes
- Touch-friendly interface
- Fast loading (<4 seconds on low-end devices)
- Accessible design (WCAG compliant)

## Future Enhancements

- [ ] Multilingual support (Swahili, French, etc.)
- [ ] Satellite imagery integration
- [ ] SMS-based alerts
- [ ] Extension officer dashboard
- [ ] Historical data tracking
- [ ] Advanced AI model integration

## License

MIT License

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

