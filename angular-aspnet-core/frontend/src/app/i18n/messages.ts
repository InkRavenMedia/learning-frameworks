import de from './messages/de.json';
import deFooter from './messages/de/footer';
import en from './messages/en.json';
import enFooter from './messages/en/footer';

export const messages = {
  en: { ...en, footer: enFooter },
  de: { ...de, footer: deFooter },
};

export type Locale = keyof typeof messages;
export type FooterMessages = (typeof messages)[Locale]['footer'];

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && Object.hasOwn(messages, value);
}
