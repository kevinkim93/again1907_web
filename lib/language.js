import english from './english.json';

function translate(value) {
  if (typeof value !== 'string') return value;
  if (Object.hasOwn(english, value)) return english[value];
  // The legacy form stores its date labels as keys. Translate only for display.
  return value.replace(/^(\d+)월 (\d+)일 \(Day\s*(\d+)\)$/i, '$1/$2 (Day $3)');
}

const korean = { lang: 'ko', en: false, t: value => value, href: path => path };
const englishLanguage = {
  lang: 'en', en: true, t: translate,
  href: path => path.replace(/^[^#]*/, url => url + (url.includes('?') ? '&' : '?') + 'lang=en'),
};

export function languageFor(lang) {
  return lang === 'en' ? englishLanguage : korean;
}
