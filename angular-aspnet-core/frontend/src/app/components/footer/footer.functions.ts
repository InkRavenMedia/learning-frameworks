import { Component, computed, inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import type footerMessages from '@/app/i18n/messages/en/footer.json';
import { WORKSPACE_STORAGE_STATUS, WorkspaceStorage } from '@/app/stores/workspace';

export function useFooterTranslations() {
  const transloco = inject(TranslocoService);
  return transloco.translateObject<typeof footerMessages>('footer');
}

@Component({
  selector: 'app-footer-storage-status',
  templateUrl: './footer-storage-status.html',
  styleUrl: './footer.scss',
  host: {
    class: 'footer__storage',
    role: 'status',
    '[attr.title]': 'hint()',
  },
})
export class FooterStorageStatus {
  private readonly translations = useFooterTranslations();
  private readonly storageStatus = inject(WorkspaceStorage).status;

  protected readonly label = computed(() =>
    this.storageStatus() === WORKSPACE_STORAGE_STATUS.Saved
      ? this.translations.saved
      : this.translations.session,
  );

  protected readonly hint = computed(() =>
    this.storageStatus() === WORKSPACE_STORAGE_STATUS.Unavailable
      ? this.translations.storageUnavailable
      : this.translations.storageHint,
  );
}
