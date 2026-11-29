import { Component } from '@angular/core';
import { useFooterTranslations } from '@/app/features/footer/use-footer-translations';
import { version } from '@/package.json';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly translations = useFooterTranslations();
  protected readonly appVersion = version;

  // Flip this to preview either label until workspace storage is available.
  protected readonly isWorkspaceSaved = false;
}
