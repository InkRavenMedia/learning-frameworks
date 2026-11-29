import { Component, input } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Footer } from '@/app/components/footer/footer';
import type { AppLocale } from '@/app/i18n/translations';
import { getWorkspaceLinks } from './workspace-layout.functions';
import { useWorkspaceTranslations } from './workspace-navigation';

@Component({
  selector: 'app-workspace-layout',
  imports: [RouterLink, RouterOutlet, Footer],
  templateUrl: './workspace-layout.html',
})
export class WorkspaceLayout {
  readonly locale = input.required<AppLocale>();

  private readonly labels = useWorkspaceTranslations();
  protected readonly navigationLabel = this.labels.navigation;
  protected readonly links = getWorkspaceLinks(this.labels);
}
