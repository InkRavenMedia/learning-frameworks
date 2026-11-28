import de from './messages/de.json';
import deFooter from './messages/de/footer.js';
import en from './messages/en.json';
import enFooter from './messages/en/footer.js';

export const messages = {
	en: { ...en, footer: enFooter },
	de: { ...de, footer: deFooter }
};

export type Locale = keyof typeof messages;
export type FooterMessages = (typeof messages)[Locale]['footer'];
