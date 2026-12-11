import { Component } from '@angular/core';
import { displayName, version } from '@/package.json';
import { FooterStorageStatus, useFooterTranslations } from './footer.functions';

@Component({
  selector: 'app-footer',
  imports: [FooterStorageStatus],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly translations = useFooterTranslations();
  protected readonly versionLabel = `${displayName.toUpperCase()} / V${version}`;
}
