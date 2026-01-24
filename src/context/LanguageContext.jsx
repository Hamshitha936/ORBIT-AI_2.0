import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getTechnicalTranslation } from '../data/translations';

const LanguageContext = createContext();

const LANGUAGES = {
    en: { name: 'English', nativeName: 'English' },
    hi: { name: 'Hindi', nativeName: 'हिन्दी' },
    ta: { name: 'Tamil', nativeName: 'தமிழ்' },
    te: { name: 'Telugu', nativeName: 'తెలుగు' }
};

// Translation cache to avoid repeated API calls
const translationCache = {};

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState(() => {
        return localStorage.getItem('preferredLanguage') || 'en';
    });
    const [isTranslating, setIsTranslating] = useState(false);

    useEffect(() => {
        localStorage.setItem('preferredLanguage', language);
        // Update HTML lang attribute for accessibility and SEO
        document.documentElement.lang = language;
        // Update document direction (for future RTL language support)
        document.documentElement.dir = 'ltr';
    }, [language]);

    const changeLanguage = useCallback((newLang) => {
        setLanguage(newLang);
    }, []);

    const value = {
        language,
        changeLanguage,
        languages: LANGUAGES,
        isTranslating,
        setIsTranslating,
        isEnglish: language === 'en'
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within LanguageProvider');
    }
    return context;
}

// Translate function using Technical Terms Dictionary + Google Cloud Translation API
export async function translateText(text, targetLang) {
    if (!text || targetLang === 'en') return text;

    const cacheKey = `${text}_${targetLang}`;
    if (translationCache[cacheKey]) {
        return translationCache[cacheKey];
    }

    // First, check if this is a technical term with pre-defined translation
    const technicalTranslation = getTechnicalTranslation(text, targetLang);
    if (technicalTranslation) {
        translationCache[cacheKey] = technicalTranslation;
        return technicalTranslation;
    }

    const GOOGLE_TRANSLATE_API_KEY = 'AIzaSyCFSTxVBypOMmLvhb3NWG3H1oz44WupMv4';

    try {
        const response = await fetch(
            `https://translation.googleapis.com/language/translate/v2?key=${GOOGLE_TRANSLATE_API_KEY}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    q: text,
                    source: 'en',
                    target: targetLang,
                    format: 'text'
                })
            }
        );
        const data = await response.json();

        if (data.data?.translations?.[0]?.translatedText) {
            const translated = data.data.translations[0].translatedText;
            translationCache[cacheKey] = translated;
            return translated;
        }
        return text;
    } catch (error) {
        console.error('Translation error:', error);
        return text;
    }
}


// Hook for translating text
export function useTranslate() {
    const { language } = useLanguage();
    const [translations, setTranslations] = useState({});

    const translate = useCallback(async (text) => {
        if (!text || language === 'en') return text;

        const cacheKey = `${text}_${language}`;
        if (translations[cacheKey]) return translations[cacheKey];

        const translated = await translateText(text, language);
        setTranslations(prev => ({ ...prev, [cacheKey]: translated }));
        return translated;
    }, [language, translations]);

    // Synchronous version that returns cached or original
    const t = useCallback((text) => {
        if (!text || language === 'en') return text;
        const cacheKey = `${text}_${language}`;
        return translations[cacheKey] || text;
    }, [language, translations]);

    // Pre-translate an array of texts
    const preTranslate = useCallback(async (texts) => {
        if (language === 'en') return;

        const newTranslations = {};
        for (const text of texts) {
            if (text && !translations[`${text}_${language}`]) {
                newTranslations[`${text}_${language}`] = await translateText(text, language);
            }
        }
        setTranslations(prev => ({ ...prev, ...newTranslations }));
    }, [language, translations]);

    return { translate, t, preTranslate, language };
}

export default LanguageContext;
