import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './LanguageSelector.css';

function LanguageSelector() {
    const { language, changeLanguage, languages } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (langCode) => {
        changeLanguage(langCode);
        setIsOpen(false);
        // Reload page to apply translations
        if (langCode !== language) {
            window.location.reload();
        }
    };

    return (
        <div className="language-selector" ref={dropdownRef}>
            <button
                className="language-btn"
                onClick={() => setIsOpen(!isOpen)}
            >
                <Globe size={18} />
                <span className="current-lang">{languages[language].nativeName}</span>
                <ChevronDown size={14} className={`chevron ${isOpen ? 'open' : ''}`} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="language-dropdown glass-card"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                    >
                        {Object.entries(languages).map(([code, lang]) => (
                            <button
                                key={code}
                                className={`language-option ${language === code ? 'active' : ''}`}
                                onClick={() => handleSelect(code)}
                            >
                                <span className="lang-native">{lang.nativeName}</span>
                                <span className="lang-name">{lang.name}</span>
                                {language === code && <Check size={16} className="check-icon" />}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default LanguageSelector;
