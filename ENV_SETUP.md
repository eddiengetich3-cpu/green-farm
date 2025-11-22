# Environment Variables Setup

## Creating Your .env File

1. **Copy the example file:**
   ```bash
   copy .env.example .env
   ```
   Or manually create a `.env` file in the root directory.

2. **Add your API keys:**

   Open the `.env` file and add your keys:

   ```env
   # OpenWeatherMap API Key (optional)
   # Get your free API key from https://openweathermap.org/api
   VITE_WEATHER_API_KEY=your_actual_openweathermap_key_here

   # OpenRouter API Key (for AI chat)
   # Get your API key from https://openrouter.ai/
   VITE_OPENROUTER_API_KEY=your_actual_openrouter_key_here
   ```

3. **Restart your dev server:**
   ```bash
   npm run dev
   ```

## API Keys

### OpenWeatherMap (Optional)
- **Purpose**: Real weather data
- **Get it**: https://openweathermap.org/api
- **Free tier**: Yes, 1,000 calls/day
- **Note**: App works without this using demo data

### OpenRouter (Optional)
- **Purpose**: Real AI-powered chat responses
- **Get it**: https://openrouter.ai/
- **Free tier**: Limited credits available
- **Note**: App works without this using rule-based responses
- **Models**: Currently uses `openai/gpt-3.5-turbo` (you can change this in `src/services/chatService.js`)

## Important Notes

- The `.env` file is already in `.gitignore` - your keys won't be committed
- Never share your API keys publicly
- Restart the dev server after adding/changing environment variables
- Environment variables must start with `VITE_` to be accessible in Vite apps

