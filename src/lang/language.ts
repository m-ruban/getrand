export const LANGUAGES = ['ru', 'en', 'es', 'sr'] as const;
export type Language = typeof LANGUAGES[number];

export const LANGUAGE_COOKIE = 'language';
export const LANGUAGE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export const isLanguage = (value: unknown): value is Language =>
    value === 'ru' || value === 'en' || value === 'sr' || value === 'es';

export const suggestedLanguage = (languages: readonly string[], currentLanguage: Language): Language | undefined => {
    const normalized = languages.map((language) => language.toLowerCase().split('-')[0]);
    if (normalized.includes(currentLanguage)) {
        return undefined;
    }
    return normalized.find(isLanguage);
};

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

export const switchLanguage = (language: Language): void => {
    const { pathname, search, hash, protocol } = window.location;
    const secure = protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${LANGUAGE_COOKIE}=${language}; Path=/; Max-Age=${LANGUAGE_COOKIE_MAX_AGE}; SameSite=Lax${secure}`;
    // Полная загрузка синхронно меняет язык SSR, данных API и внешних комментариев.
    window.location.assign(languagePath(pathname, language) + search + hash);
};
