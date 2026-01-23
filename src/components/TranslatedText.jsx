import { useState, useEffect, memo } from 'react';
import { useLanguage, translateText } from '../context/LanguageContext';

// Component that automatically translates text
const TranslatedText = memo(function TranslatedText({ children, as: Component = 'span', ...props }) {
    const { language } = useLanguage();
    const [translatedText, setTranslatedText] = useState(children);

    useEffect(() => {
        let mounted = true;

        if (language === 'en' || !children) {
            setTranslatedText(children);
            return;
        }

        // Check localStorage cache first
        const cacheKey = `trans_${language}_${children}`;
        const cached = localStorage.getItem(cacheKey);
        if (cached) {
            setTranslatedText(cached);
            return;
        }

        // Translate and cache
        translateText(children, language).then(result => {
            if (mounted && result) {
                setTranslatedText(result);
                localStorage.setItem(cacheKey, result);
            }
        });

        return () => { mounted = false; };
    }, [children, language]);

    return <Component {...props}>{translatedText}</Component>;
});

// Hook version for more control
export function useAutoTranslate(text) {
    const { language } = useLanguage();
    const [translatedText, setTranslatedText] = useState(text);

    useEffect(() => {
        let mounted = true;

        if (language === 'en' || !text) {
            setTranslatedText(text);
            return;
        }

        const cacheKey = `trans_${language}_${text}`;
        const cached = localStorage.getItem(cacheKey);
        if (cached) {
            setTranslatedText(cached);
            return;
        }

        translateText(text, language).then(result => {
            if (mounted && result) {
                setTranslatedText(result);
                localStorage.setItem(cacheKey, result);
            }
        });

        return () => { mounted = false; };
    }, [text, language]);

    return translatedText;
}

// Batch translate multiple strings
export function useTranslateAll(texts) {
    const { language } = useLanguage();
    const [translations, setTranslations] = useState({});

    useEffect(() => {
        if (language === 'en') {
            const result = {};
            texts.forEach(t => result[t] = t);
            setTranslations(result);
            return;
        }

        const translateAll = async () => {
            const result = {};
            for (const text of texts) {
                if (!text) continue;
                const cacheKey = `trans_${language}_${text}`;
                const cached = localStorage.getItem(cacheKey);
                if (cached) {
                    result[text] = cached;
                } else {
                    const translated = await translateText(text, language);
                    result[text] = translated;
                    localStorage.setItem(cacheKey, translated);
                }
            }
            setTranslations(result);
        };

        translateAll();
    }, [language, texts.join(',')]);

    return translations;
}

export default TranslatedText;
