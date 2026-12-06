import en from '@/locales/en.json';
import fr from '@/locales/fr.json';
import es from '@/locales/es.json';
import de from '@/locales/de.json';
import pt from '@/locales/pt.json';
import it from '@/locales/it.json';
export const locales = ['en','fr','es','de','pt','it'] as const;
export type Locale = typeof locales[number];
export const languageNames:Record<Locale,string>={en:'English',fr:'Français',es:'Español',de:'Deutsch',pt:'Português',it:'Italiano'};
const translations:Record<Locale,any>={en,fr,es,de,pt,it};
export function getMessages(locale:Locale){return translations[locale]||en}
