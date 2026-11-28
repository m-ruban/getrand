export const LANGUAGES = ['ru', 'en', 'es', 'sr'] as const;
export type Language = typeof LANGUAGES[number];

export const LANGUAGE_COOKIE = 'language';
export const LANGUAGE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export const isLanguage = (value: unknown): value is Language =>
    value === 'ru' || value === 'en' || value === 'sr' || value === 'es';

let resolveLanguage: () => Language = () => 'ru';

export const setLanguageResolver = (resolver: () => Language): void => {
    resolveLanguage = resolver;
};

export const getLanguage = (): Language => resolveLanguage();

export const languageFromPath = (url: string): Language | undefined =>
    url.match(/^\/(en|sr|es)(?=\/|\?|#|$)/)?.[1] as Language | undefined;

export const stripLanguagePrefix = (url: string): string => url.replace(/^\/(?:en|sr|es)(?=\/|\?|#|$)/, '') || '/';

export const languagePath = (url: string, language: Language = getLanguage()): string => {
    const path = stripLanguagePrefix(url);
    const normalized = `/${path.replace(/^[\\/]+/, '')}`;
    return language === 'ru' ? normalized : `/${language}${normalized}`;
};
