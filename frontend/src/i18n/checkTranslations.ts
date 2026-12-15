type TranslationNode = Record<string, unknown>;

/**
 * Recursively collects all leaf key paths from a translation dictionary.
 */
function collectLeafKeys(obj: TranslationNode, prefix = ''): string[] {
  const keys: string[] = [];
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      keys.push(...collectLeafKeys(value as TranslationNode, fullKey));
    } else {
      keys.push(fullKey);
    }
  }
  return keys;
}

function getValueAtPath(obj: TranslationNode, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, part) => {
    if (acc && typeof acc === 'object' && part in (acc as TranslationNode)) {
      return (acc as TranslationNode)[part];
    }
    return undefined;
  }, obj);
}

export interface TranslationAuditResult {
  locale: string;
  missingKeys: string[];
  emptyKeys: string[];
}

/**
 * Audits target locale dictionaries against the canonical English dictionary.
 * In development mode, logs any missing or empty keys to the console so
 * untranslated strings are caught immediately.
 */
export function auditTranslations(
  enDict: TranslationNode,
  locales: Record<string, TranslationNode>
): TranslationAuditResult[] {
  const enKeys = collectLeafKeys(enDict);
  const results: TranslationAuditResult[] = [];

  for (const [locale, dict] of Object.entries(locales)) {
    const missingKeys: string[] = [];
    const emptyKeys: string[] = [];

    for (const key of enKeys) {
      const val = getValueAtPath(dict, key);
      if (val === undefined) {
        missingKeys.push(key);
      } else if (typeof val === 'string' && val.trim() === '') {
        emptyKeys.push(key);
      }
    }

    results.push({ locale, missingKeys, emptyKeys });

    if (
      process.env.NODE_ENV === 'development' &&
      (missingKeys.length > 0 || emptyKeys.length > 0)
    ) {
      // eslint-disable-next-line no-console
      console.warn(
        `[i18n audit] Locale "${locale}" has ${missingKeys.length} missing and ${emptyKeys.length} empty keys.`,
        { missingKeys: missingKeys.slice(0, 20), emptyKeys: emptyKeys.slice(0, 20) }
      );
    }
  }

  return results;
}
