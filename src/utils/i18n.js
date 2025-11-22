// Internationalization support
// Currently supports English, with structure for adding more languages

const translations = {
  en: {
    app: {
      title: 'Green Farm',
      subtitle: 'Climate-aware farming guidance'
    },
    crop: {
      select: 'Select Your Crop',
      placeholder: 'Choose a crop...'
    },
    location: {
      select: 'Select Your Location',
      placeholder: 'Choose a location...',
      custom: 'Enter city or region name',
      add: 'Add'
    },
    weather: {
      title: 'Weather Conditions',
      temperature: 'Temperature',
      humidity: 'Humidity',
      rainfall: 'Rainfall',
      wind: 'Wind',
      insight: 'Quick Insight'
    },
    advisory: {
      title: "Today's Advisory"
    },
    chat: {
      title: 'Ask Me Anything',
      placeholder: 'Ask a question about your crop...',
      quickQuestions: 'Quick questions:',
      send: 'Send'
    },
    alerts: {
      highTemp: 'High Temperature Alert',
      drought: 'Drought Warning',
      disease: 'Disease Risk Alert',
      wind: 'Strong Wind Warning'
    },
    common: {
      getStarted: 'Get Started',
      getAdvisory: 'Get My Advisory',
      offline: 'Offline',
      poweredBy: 'Green Farm • Climate-Aware Farming'
    }
  },
  // Swahili translations (example structure)
  sw: {
    app: {
      title: 'Mshauri wa Kilimo AI',
      subtitle: 'Miongozo ya kilimo yenye ufahamu wa hali ya hewa'
    },
    crop: {
      select: 'Chagua Mazao Yako',
      placeholder: 'Chagua mazao...'
    },
    location: {
      select: 'Chagua Eneo Lako',
      placeholder: 'Chagua eneo...',
      custom: 'Ingiza jina la jiji au eneo',
      add: 'Ongeza'
    },
    weather: {
      title: 'Hali ya Hewa',
      temperature: 'Joto',
      humidity: 'Unyevu',
      rainfall: 'Mvua',
      wind: 'Upepo',
      insight: 'Ufahamu wa Haraka'
    },
    advisory: {
      title: 'Ushauri wa Leo'
    },
    chat: {
      title: 'Niulize Kitu Chochote',
      placeholder: 'Uliza swali kuhusu mazao yako...',
      quickQuestions: 'Maswali ya haraka:',
      send: 'Tuma'
    },
    alerts: {
      highTemp: 'Onyo la Joto la Juu',
      drought: 'Onyo la Ukame',
      disease: 'Onyo la Hatari ya Magonjwa',
      wind: 'Onyo la Upepo Mkuu'
    },
    common: {
      getStarted: 'Anza',
      getAdvisory: 'Pata Ushauri Wangu',
      offline: 'Nje ya Mtandao',
      poweredBy: 'Inaendeshwa na AI • Kilimo chenye Ufahamu wa Hali ya Hewa'
    }
  }
};

let currentLanguage = 'en';

export const setLanguage = (lang) => {
  if (translations[lang]) {
    currentLanguage = lang;
    localStorage.setItem('preferredLanguage', lang);
  }
};

export const getLanguage = () => {
  const saved = localStorage.getItem('preferredLanguage');
  if (saved && translations[saved]) {
    currentLanguage = saved;
  }
  return currentLanguage;
};

export const t = (key) => {
  const keys = key.split('.');
  let value = translations[currentLanguage];
  
  for (const k of keys) {
    if (value && value[k]) {
      value = value[k];
    } else {
      // Fallback to English
      value = translations.en;
      for (const k2 of keys) {
        value = value?.[k2];
      }
      break;
    }
  }
  
  return value || key;
};

// Initialize language from localStorage
getLanguage();

