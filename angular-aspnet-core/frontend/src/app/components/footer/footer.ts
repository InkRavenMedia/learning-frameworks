import { Component, input } from '@angular/core';
import { version } from '../../../../package.json';
import type { FooterMessages } from '../../i18n/messages';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  readonly labels = input.required<FooterMessages>();
  protected readonly appVersion = version;

  // Flip this to preview either label until workspace storage is available.
  protected readonly isWorkspaceSaved = false;
}
