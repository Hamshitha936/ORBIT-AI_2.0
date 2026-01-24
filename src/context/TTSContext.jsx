import { createContext, useContext, useState, useRef, useCallback } from 'react';

const TTSContext = createContext();

export function TTSProvider({ children }) {
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const utteranceRef = useRef(null);

    // Check if browser supports speech synthesis
    const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

    // Get page text content (excluding scripts, styles, and hidden elements)
    const getPageText = useCallback(() => {
        const mainContent = document.querySelector('.page-content') || document.body;

        // Create a clone to manipulate without affecting the DOM
        const clone = mainContent.cloneNode(true);

        // Remove elements that shouldn't be read
        const elementsToRemove = clone.querySelectorAll(
            'script, style, nav, .sidebar, button, input, select, textarea, [aria-hidden="true"], .sr-only'
        );
        elementsToRemove.forEach(el => el.remove());

        // Get text content and clean it up
        let text = clone.textContent || clone.innerText || '';

        // Clean up whitespace
        text = text.replace(/\s+/g, ' ').trim();

        return text;
    }, []);

    // Speak text
    const speak = useCallback((text) => {
        if (!isSupported) {
            console.warn('Speech synthesis not supported');
            return;
        }

        // Cancel any ongoing speech
        window.speechSynthesis.cancel();

        const textToSpeak = text || getPageText();

        if (!textToSpeak) {
            console.warn('No text to speak');
            return;
        }

        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        utterance.lang = 'en-US';
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;

        // Get available voices and prefer a natural English voice
        const voices = window.speechSynthesis.getVoices();
        const englishVoice = voices.find(voice =>
            voice.lang.startsWith('en') && voice.name.includes('Google')
        ) || voices.find(voice => voice.lang.startsWith('en'));

        if (englishVoice) {
            utterance.voice = englishVoice;
        }

        utterance.onstart = () => {
            setIsSpeaking(true);
            setIsPaused(false);
        };

        utterance.onend = () => {
            setIsSpeaking(false);
            setIsPaused(false);
        };

        utterance.onerror = (event) => {
            console.error('Speech error:', event);
            setIsSpeaking(false);
            setIsPaused(false);
        };

        utteranceRef.current = utterance;
        window.speechSynthesis.speak(utterance);
    }, [isSupported, getPageText]);

    // Read current page
    const readPage = useCallback(() => {
        speak();
    }, [speak]);

    // Stop speaking
    const stop = useCallback(() => {
        if (!isSupported) return;
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        setIsPaused(false);
    }, [isSupported]);

    // Pause speaking
    const pause = useCallback(() => {
        if (!isSupported || !isSpeaking) return;
        window.speechSynthesis.pause();
        setIsPaused(true);
    }, [isSupported, isSpeaking]);

    // Resume speaking
    const resume = useCallback(() => {
        if (!isSupported || !isPaused) return;
        window.speechSynthesis.resume();
        setIsPaused(false);
    }, [isSupported, isPaused]);

    // Toggle speaking
    const toggle = useCallback(() => {
        if (isSpeaking) {
            stop();
        } else {
            readPage();
        }
    }, [isSpeaking, stop, readPage]);

    const value = {
        isSupported,
        isSpeaking,
        isPaused,
        speak,
        readPage,
        stop,
        pause,
        resume,
        toggle
    };

    return (
        <TTSContext.Provider value={value}>
            {children}
        </TTSContext.Provider>
    );
}

export function useTTS() {
    const context = useContext(TTSContext);
    if (!context) {
        throw new Error('useTTS must be used within a TTSProvider');
    }
    return context;
}

export default TTSContext;
