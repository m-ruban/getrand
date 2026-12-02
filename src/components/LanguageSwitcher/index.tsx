import React, { ChangeEvent, FC } from 'react';
import { getLanguage, isLanguage, LANGUAGES, switchLanguage } from 'lang/language';

import { getTrl } from 'lang/trls';

import 'components/LanguageSwitcher/languageSwitcher.less';

const LanguageSwitcher: FC = () => {
    const onChange = (event: ChangeEvent<HTMLSelectElement>) => {
        const language = event.target.value;
        if (!isLanguage(language) || language === getLanguage()) {
            return;
        }
        switchLanguage(language);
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
