import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { messages, type Locale } from '@/app/i18n/messages';
import { workspaceTitle, type WorkspacePageId } from './workspace-navigation';

@Component({
  selector: 'app-workspace-page',
  imports: [RouterLink],
  templateUrl: './workspace-page.html',
})
export class WorkspacePage {
  readonly locale = input.required<Locale>();
  readonly page = input.required<WorkspacePageId>();

  protected readonly title = computed(() => workspaceTitle(this.locale(), this.page()));
  protected readonly languageLabel = computed(() => messages[this.locale()].Knowledge.language);
}
