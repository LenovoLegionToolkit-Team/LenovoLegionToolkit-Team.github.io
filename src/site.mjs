export const repo = 'https://github.com/LenovoLegionToolkit-Team/LenovoLegionToolkit';
export const locales = {
  en: { label: 'English', lang: 'en' },
  'zh-hans': { label: '简体中文', lang: 'zh-CN' },
  'zh-hant': { label: '繁體中文', lang: 'zh-TW' },
};
export function homePath(locale, defaultLanguage) {
  return locale === defaultLanguage ? '/' : base(locale);
}

export function base(locale) {
  return '/' + locale + '/';
}

export function downloadsPath(locale, content) {
  if (!content.localizedDownloads) return content.releasePage;
  return locale === content.defaultLanguage ? '/downloads/' : base(locale) + 'downloads/';
}
