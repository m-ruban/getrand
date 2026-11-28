import { getLanguage, languagePath, LANGUAGES } from 'lang/language';

import { MetaTags } from 'models/metaTags';

import { host } from 'modules/links';

const tags = ({ title, description, keywords, canonical }: MetaTags, path: string, preview: string): string => {
    const defaultPreviewTag = `${host}/img/logo/gs_preview.jpg`;
    const canonicalUrl = new URL(canonical || path, host);
    const canonicalPath = canonicalUrl.pathname + canonicalUrl.search;
    const tags = [
        `<title>${title}</title>`,
        `<meta name="description" lang="${getLanguage()}" content="${description}" />`,
        `<meta name="keywords" content="${keywords}"/>`,
        `<meta property="og:title" content="${title}" />`,
        `<meta property="og:image" content="${preview || defaultPreviewTag}" />`,
        `<meta property="og:url" content="${host}${path}" />`,
        `<link rel="canonical" href="${host}${languagePath(canonicalPath)}" />`,
        ...LANGUAGES.map(
            (language) =>
                `<link rel="alternate" hreflang="${language}" href="${host}${languagePath(canonicalPath, language)}" />`
        ),
        `<link rel="alternate" hreflang="x-default" href="${host}${languagePath(canonicalPath, 'ru')}" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
    ];
    return tags.join('');
};

export default tags;
