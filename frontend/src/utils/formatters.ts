const LOCALE_MAP: Record<string, string> = {
  en: 'en-US',
  si: 'si-LK',
  ta: 'ta-LK',
};

export function getIntlLocale(lang?: string): string {
  const code = (lang || 'en').split('-')[0];
  return LOCALE_MAP[code] || 'en-US';
}

export function formatLocalizedDate(
  dateValue: string | Date,
  lang?: string,
  options: Intl.DateTimeFormatOptions = {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }
): string {
  const d = typeof dateValue === 'string' ? new Date(dateValue) : dateValue;
  if (Number.isNaN(d.getTime())) return String(dateValue);
  return new Intl.DateTimeFormat(getIntlLocale(lang), options).format(d);
}

export function formatLocalizedTime(dateValue: Date = new Date(), lang?: string): string {
  return new Intl.DateTimeFormat(getIntlLocale(lang), {
    hour: '2-digit',
    minute: '2-digit',
  }).format(dateValue);
}

export function formatLocalizedNumber(
  value: number,
  lang?: string,
  options?: Intl.NumberFormatOptions
): string {
  return new Intl.NumberFormat(getIntlLocale(lang), options).format(value);
}

export function formatFileSizeMB(bytes: number, lang?: string): string {
  const mb = bytes / (1024 * 1024);
  return formatLocalizedNumber(mb, lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
