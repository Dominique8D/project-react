import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { DutchCommonLang } from './utils/lang-objects/common/nl';
import { EnglishCommonLang } from './utils/lang-objects/common/gb';
import { DutchBlogLang } from './utils/lang-objects/blog/nl';
import { EnglishBlogLang } from './utils/lang-objects/blog/gb';
import { DutchSiteToolsLang } from './utils/lang-objects/site-tools/nl';
import { EnglishSiteToolsLang } from './utils/lang-objects/site-tools/gb';

// https://react.i18next.com/guides/quick-start
const resources = {
  nl: { common: DutchCommonLang, blog: DutchBlogLang, siteTools: DutchSiteToolsLang },
  gb: { common: EnglishCommonLang, blog: EnglishBlogLang, siteTools: EnglishSiteToolsLang },
};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: 'nl', // language to use, more information here: https://www.i18next.com/overview/configuration-options#languages-namespaces-resources
    // you can use the i18n.changeLanguage function to change the language manually: https://www.i18next.com/overview/api#changelanguage
    // if you're using a language detector, do not define the lng option

    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export default i18n;
