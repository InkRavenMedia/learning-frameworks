import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { AppLocale } from '@/app/i18n/translations';
import { useWorkspaceTranslations, type WorkspacePageId } from './workspace-navigation';

@Component({
  selector: 'app-workspace-page',
  imports: [RouterLink],
  templateUrl: './workspace-page.html',
})
export class WorkspacePage {
  readonly locale = input.required<AppLocale>();
  readonly page = input.required<WorkspacePageId>();

  private readonly labels = useWorkspaceTranslations();
  protected readonly title = computed(() => this.labels[this.page()]);
  protected readonly languageLabel = this.labels.language;
}
