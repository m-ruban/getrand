import cyrillic from 'gg-ukit/styles/woff/ibm-plex-sans-cyrillic.woff2';
import latin from 'gg-ukit/styles/woff/ibm-plex-sans-latin.woff2';
import latinExt from 'gg-ukit/styles/woff/ibm-plex-sans-latin-ext.woff2';

export const getFontPreloadTags = (language) => {
    const fonts = [latin];
    if (language === 'ru') {
        fonts.push(cyrillic);
    } else if (language === 'sr') {
        fonts.push(latinExt);
    }

    // Use the same hashed files as the client CSS, served from the site root.
    return fonts
        .map((font) => `<link rel="preload" href="/${font}" as="font" type="font/woff2" crossorigin="anonymous">`)
        .join('');
};
