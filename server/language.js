import { AsyncLocalStorage } from 'async_hooks';
import {
    getLanguage,
    isLanguage,
    LANGUAGE_COOKIE,
    LANGUAGE_COOKIE_MAX_AGE,
    languageFromPath,
    setLanguageResolver,
} from 'lang/language';

const parseCookies = (header = '') =>
    header.split(';').reduce((result, cookie) => {
        const separator = cookie.indexOf('=');
        if (separator !== -1) {
            result[cookie.slice(0, separator).trim()] = cookie.slice(separator + 1).trim();
        }
        return result;
    }, {});

export const languageFromCookies = (header = '') => {
    const language = parseCookies(header)[LANGUAGE_COOKIE];
    return isLanguage(language) ? language : 'ru';
};

export const apiLanguage = (url, language = getLanguage()) => {
    if (language === 'ru') {
        return url;
    }
    const separator = url.indexOf('?');
    const path = separator === -1 ? url : url.slice(0, separator);
    const query = separator === -1 ? '' : url.slice(separator + 1);
    const params = new URLSearchParams(query);
    params.set('lang', language);
    return `${path}?${params}`;
};

const languages = new AsyncLocalStorage();
setLanguageResolver(() => languages.getStore() || 'ru');

export const withLanguage = (handler) => (req, res, next) => {
    const cookies = parseCookies(req.headers.cookie);
    // Явный язык в ссылке важнее сохранённого выбора, в том числе при первом посещении.
    const language = languageFromPath(req.originalUrl) || languageFromCookies(req.headers.cookie);
    if (cookies[LANGUAGE_COOKIE] !== language) {
        res.cookie(LANGUAGE_COOKIE, language, {
            maxAge: LANGUAGE_COOKIE_MAX_AGE * 1000,
            path: '/',
            sameSite: 'lax',
            secure: req.secure || req.get('x-forwarded-proto') === 'https',
        });
    }
    return languages.run(language, () => {
        res.set('Cache-Control', 'private, no-store');
        res.vary('Cookie');
        return handler(req, res, next);
    });
};
