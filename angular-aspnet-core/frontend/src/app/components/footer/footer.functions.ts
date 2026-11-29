import { inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import type footerMessages from '@/app/i18n/messages/en/footer.json';

export function useFooterTranslations() {
  const transloco = inject(TranslocoService);
  return transloco.translateObject<typeof footerMessages>('footer');
}
