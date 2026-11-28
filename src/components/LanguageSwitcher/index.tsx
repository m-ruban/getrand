import React, { ChangeEvent, FC } from 'react';
import {
    getLanguage,
    isLanguage,
    LANGUAGE_COOKIE,
    LANGUAGE_COOKIE_MAX_AGE,
    languagePath,
    LANGUAGES,
} from 'lang/language';

import { getTrl } from 'lang/trls';

import 'components/LanguageSwitcher/languageSwitcher.less';

const LanguageSwitcher: FC = () => {
    const onChange = (event: ChangeEvent<HTMLSelectElement>) => {
        const language = event.target.value;
        if (!isLanguage(language) || language === getLanguage()) {
            return;
        }
        const { pathname, search, hash, protocol } = window.location;
        const secure = protocol === 'https:' ? '; Secure' : '';
        document.cookie = `${LANGUAGE_COOKIE}=${language}; Path=/; Max-Age=${LANGUAGE_COOKIE_MAX_AGE}; SameSite=Lax${secure}`;
        // Полная загрузка синхронно меняет язык SSR, данных API и внешних комментариев.
        window.location.assign(languagePath(pathname, language) + search + hash);
    };

    return (
        <div className="language-switcher">
            <span className="language-switcher__icon" aria-hidden="true" />
            <select
                className="language-switcher__select"
                aria-label={getTrl('languageLabel')}
                value={getLanguage()}
                onChange={onChange}
            >
                {LANGUAGES.map((language) => (
                    <option key={language} value={language} lang={language}>
                        {language.toUpperCase()}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default LanguageSwitcher;
