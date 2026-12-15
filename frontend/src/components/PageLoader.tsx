import React from 'react';
import { useTranslation } from 'react-i18next';
import { Loader2 } from 'lucide-react';

export function PageLoader() {
  const { t } = useTranslation();

  return (
    <div
      className="flex min-h-[60vh] flex-col items-center justify-center gap-3 bg-[#12111E] text-[#B8B1CC]"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#302B43] bg-[#1C192B]">
        <Loader2 className="h-6 w-6 animate-spin text-[#908BFA]" aria-hidden="true" />
      </div>
      <span className="text-sm font-medium text-[#B8B1CC]">{t('common.loading')}</span>
    </div>
  );
}
