# Setup Instructions

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   Navigate to `http://localhost:3000`

## PWA Icons

The app requires PWA icons for installation. Create these files in the `public` directory:

- `pwa-192x192.png` - 192x192 icon
- `pwa-512x512.png` - 512x512 icon
- `apple-touch-icon.png` - 180x180 for iOS
- `mask-icon.svg` - SVG icon for Safari

You can use any image editor or online tool to create these. The icons should represent farming/agriculture.

## Weather API Setup (Optional)

1. Sign up for a free API key at [OpenWeatherMap](https://openweathermap.org/api)
2. Create a `.env` file in the root directory:
   ```
   VITE_WEATHER_API_KEY=your_api_key_here
   ```
3. Restart the development server

**Note:** The app works without an API key using demo weather data.

## Building for Production

```bash
npm run build
```

The `dist` folder will contain the production build. Deploy this to any static hosting service (Netlify, Vercel, GitHub Pages, etc.).

## Testing Offline Mode

1. Open the app in your browser
2. Open DevTools (F12)
3. Go to Network tab
4. Select "Offline" from the throttling dropdown
5. The app should continue working with cached data

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari (iOS 11.3+)
- Samsung Internet

All modern browsers with service worker support.

