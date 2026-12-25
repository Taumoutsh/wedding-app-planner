import type { Language } from '../i18n/translations';

const locale = (language: Language) => (language === 'fr' ? 'fr-FR' : 'en-US');

// Whole amounts are shown without decimals ("1 800 €"), others with two.
export const formatPrice = (amount: number, language: Language) =>
  new Intl.NumberFormat(locale(language), {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);

// The year is only shown when it is not the current one.
export const formatDate = (value: Date | string, language: Language) => {
  const date = new Date(value);
  return date.toLocaleDateString(locale(language), {
    day: 'numeric',
    month: 'short',
    year: date.getFullYear() === new Date().getFullYear() ? undefined : 'numeric',
  });
};

// Late = the deadline day is over and the subtask is not finished.
export const isLate = (date: Date | string | null | undefined, progressPercentage: number) => {
  if (!date || progressPercentage >= 100) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(date) < today;
};
