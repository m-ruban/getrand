import React, { FC, useState } from 'react';
import classnames from 'classnames';
import { getLanguage } from 'lang/language';

import Column from 'gg-ukit/components/Column';
import ColumnsWrapper from 'gg-ukit/components/ColumnsWrapper';

import LanguageSwitcher from 'components/LanguageSwitcher';
import SearchForm from 'components/SearchForm';
import SearchInput from 'components/SearchInput';

import { getTrl } from 'lang/trls';

import 'components/TopLine/topLine.less';

const TopLine: FC = () => {
    const isRussian = getLanguage() === 'ru';
    const [showSearch, setShowSearch] = useState<boolean>(false);
    return (
        <ColumnsWrapper>
            <Column l={12} m={12} s={6} xs={4}>
                <div className="top-line-wrapper">
                    <div className="top-line-icons">
                        <a
                            href="https://zen.yandex.ru/godlike_goblin"
                            aria-label={getTrl('zenLinkLabel')}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <div className="top-line-icon top-line-icon_zen" />
                        </a>
                        <a
                            href={isRussian ? 'https://boosty.to/gamespirit.org' : 'https://ko-fi.com/gamespiritorg'}
                            aria-label={getTrl(isRussian ? 'boostyLinkLabel' : 'kofiLinkLabel')}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <div
                                className={classnames(
                                    'top-line-icon',
                                    isRussian ? 'top-line-icon_boosty' : 'top-line-icon_kofi'
                                )}
                            />
                        </a>
                    </div>
                    <div className="top-line-search top-line-search_desktop">
                        <SearchForm>
                            <SearchInput />
                        </SearchForm>
                    </div>
                    <button
                        type="button"
                        aria-label={getTrl('searchLabel')}
                        aria-expanded={showSearch}
                        className="top-line-icon top-line-icon_search"
                        onClick={() => {
                            setShowSearch(!showSearch);
                        }}
                    />
                    <span className="top-line-divider" aria-hidden="true" />
                    <LanguageSwitcher />
                </div>
                <div
                    className={classnames('top-line-search', 'top-line-search_mobile', {
                        'top-line-search_mobile-hide': !showSearch,
                    })}
                >
                    <SearchForm>
                        <SearchInput />
                    </SearchForm>
                </div>
            </Column>
        </ColumnsWrapper>
    );
};

export default TopLine;
