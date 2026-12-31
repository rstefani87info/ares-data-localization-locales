
import { getByPropertyPath } from '@ares/data-objects'
export const DEFAULT_DATE_FORMAT = "dd/MM/yyyy";

export const DEFAULT_TIME_FORMAT = "HH:mm";

export const DEFAULT_TIME_FORMAT_TO_SECONDS = "HH:mm:ss A";



export function getSystemLanguage(fallback = 'en') {
    if (globalThis.window !== undefined &&
        globalThis.navigator?.language) {
        return globalThis.navigator.language;
    }

    try {
        const locale = Intl.DateTimeFormat()
            .resolvedOptions()
            .locale;

        if (locale) {return locale;}
    } catch {
      throw new Error("failedToGetSystemLanguage");
    }

    return fallback;
}



export function getAvailableLanguageCodes(...modules) {
  return {...modules.reduce((acc, module) => ({ ...acc, ...module.LANGUAGE_CODES }), {})};
};

export function getAvailableCountryCodes(...modules) {
  return {...modules.reduce((acc, module) => ({ ...acc, ...module.COUNTRY_CODES }), {})};
};

function resolveTranslation(lang, key, languages, fallback) {
  if (typeof lang === "function") {
    return lang(null, languages, fallback);
  }
  if (typeof lang === "object" && lang !== null) {
    return getByPropertyPath(lang, key);
  }
  return null;
}

export function translate(key, languages, fallback = null, formatter = null) {
  for (const lang of languages) {
    let ret = resolveTranslation(lang, key, languages, fallback);
    
    if (ret !== null && ret !== undefined) {
      if (typeof formatter === "function") {
        ret = formatter(ret);
      }
      return ret;
    }
  }
  return fallback !== null && fallback !== undefined ? fallback : key;
}

export function i18nObjectTranslate(key, languages, fallback = null, formatter = null) {
  for (const lang of languages) {
    if (key[lang]) {
      let ret = key[lang];
      if (typeof formatter === "function") {
        ret = formatter(ret);
      }
      return ret;
    }
  }
  return fallback !== null && fallback !== undefined ? fallback : key;
}