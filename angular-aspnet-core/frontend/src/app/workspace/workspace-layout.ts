import { Component, computed, DOCUMENT, effect, inject, input } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Footer } from '@/app/components/footer/footer';
import { messages, type Locale } from '@/app/i18n/messages';
import { workspacePages, workspaceTitle } from './workspace-navigation';

@Component({
  selector: 'app-workspace-layout',
  imports: [RouterLink, RouterOutlet, Footer],
  templateUrl: './workspace-layout.html',
})
export class WorkspaceLayout {
  readonly locale = input.required<Locale>();
  protected readonly translations = computed(() => messages[this.locale()]);
  protected readonly links = computed(() => {
    const locale = this.locale();
    return workspacePages.map((page) => ({ page, label: workspaceTitle(locale, page) }));
  });

  constructor() {
    const document = inject(DOCUMENT);
    effect(() => {
      document.documentElement.lang = this.locale();
    });
  }
}
