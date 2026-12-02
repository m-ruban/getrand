import React, { FC, useEffect, useState } from 'react';
import { getLanguage, Language, suggestedLanguage, switchLanguage } from 'lang/language';

import Button from 'gg-ukit/components/Button';
import Decline from 'gg-ukit/components/Icon/Decline';
import Colors from 'gg-ukit/modules/colors';

import { getTrl } from 'lang/trls';

import 'components/LanguageBanner/languageBanner.less';

const DISMISSED_STORAGE_KEY = 'language_banner_dismissed_until';
const DISMISSED_TTL = 1000 * 60 * 60 * 24 * 30;

const isDismissed = (): boolean => {
    try {
        return Number(window.localStorage.getItem(DISMISSED_STORAGE_KEY)) > Date.now();
    } catch {
        return false;
    }
};

const rememberDismissal = (): void => {
    try {
        window.localStorage.setItem(DISMISSED_STORAGE_KEY, String(Date.now() + DISMISSED_TTL));
    } catch {
        // При недоступном storage продолжаем без сохранения.
    }
};

const trackAction = async (action: 'switch' | 'dismiss', language: Language): Promise<void> => {
    try {
        await window.umami?.track(`language-banner-${action}`, { language });
    } catch (e) {
        // Ошибка аналитики не должна мешать действиям пользователя.
    }
};

const LanguageBanner: FC = () => {
    const [targetLanguage, setTargetLanguage] = useState<Language>();
    const [isSwitching, setIsSwitching] = useState(false);

    useEffect(() => {
        if (isDismissed()) {
            return;
        }
        const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
        setTargetLanguage(suggestedLanguage(languages, getLanguage()));
    }, []);

    if (!targetLanguage) {
        return null;
    }

    const onSwitch = async () => {
        setIsSwitching(true);
        rememberDismissal();
        await Promise.race([
            trackAction('switch', targetLanguage),
            new Promise<void>((resolve) => window.setTimeout(resolve, 500)),
        ]);
        switchLanguage(targetLanguage);
    };

    const onDismiss = () => {
        rememberDismissal();
        setTargetLanguage(undefined);
        void trackAction('dismiss', targetLanguage);
    };

    const switchButtonProps: React.ButtonHTMLAttributes<HTMLButtonElement> = {
        type: 'button',
        disabled: isSwitching,
    };

    return (
        <aside className="language-banner" lang={targetLanguage} aria-label={getTrl('languageLabel', targetLanguage)}>
            <p className="language-banner__message">{getTrl('languageSuggestion', targetLanguage)}</p>
            <div className="language-banner__action">
                <Button {...switchButtonProps} onClick={onSwitch} rounded>
                    {getTrl('languageSuggestionAction', targetLanguage)}
                </Button>
            </div>
            <button
                type="button"
                className="language-banner__close"
                aria-label={getTrl('languageSuggestionDismiss', targetLanguage)}
                disabled={isSwitching}
                onClick={onDismiss}
            >
                <span aria-hidden="true">
                    <Decline color={Colors.Secondary} />
                </span>
            </button>
        </aside>
    );
};

export default LanguageBanner;
