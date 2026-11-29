import { Component } from '@angular/core';
import { displayName, version } from '@/package.json';
import { useFooterTranslations } from './footer.functions';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly translations = useFooterTranslations();
  protected readonly versionLabel = `${displayName.toUpperCase()} / V${version}`;

  // Flip this to preview either label until workspace storage is available.
  protected readonly isWorkspaceSaved = false;
}
