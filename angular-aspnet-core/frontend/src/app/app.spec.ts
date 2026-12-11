import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { translationProviders } from './i18n/translations';

const workspaceStorageKey = 'ai-lab.angular.workspace.v1';

describe('App', () => {
  beforeEach(async () => {
    localStorage.removeItem(workspaceStorageKey);
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [...translationProviders, provideRouter(routes, withComponentInputBinding())],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.removeItem(workspaceStorageKey);
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('renders the Knowledge page and shared footer when switching languages', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    const document = TestBed.inject(DOCUMENT);
    const compiled = fixture.nativeElement as HTMLElement;

    for (const [locale, title, status] of [
      ['en', 'Knowledge', 'Saved locally'],
      ['de', 'Wissen', 'Lokal gespeichert'],
      ['en', 'Knowledge', 'Saved locally'],
    ]) {
      await router.navigateByUrl(`/${locale}/knowledge`);
      await fixture.whenStable();
      expect(document.documentElement.lang).toBe(locale);
      expect(compiled.querySelector('h1')?.textContent).toBe(title);
      expect(compiled.querySelectorAll('header nav a')).toHaveLength(4);
      expect(compiled.querySelector('a[aria-current="page"]')?.getAttribute('lang')).toBe(locale);
      expect(compiled.querySelector('footer [role="status"]')?.textContent?.trim()).toBe(status);
    }

    expect(JSON.parse(localStorage.getItem(workspaceStorageKey) ?? 'null')).toEqual({
      schemaVersion: 1,
      conversations: [],
      documents: [],
      chunks: [],
      runs: [],
    });
  });

  it('preserves unreadable workspace data and shows the storage warning', async () => {
    const unreadableWorkspace = '{malformed';
    localStorage.setItem(workspaceStorageKey, unreadableWorkspace);

    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/en/knowledge');
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const status = compiled.querySelector('footer [role="status"]');
    expect(status?.textContent?.trim()).toBe('Session only');
    expect(status?.getAttribute('title')).toBe(
      'Browser storage is unavailable or the workspace could not be read.',
    );
    expect(localStorage.getItem(workspaceStorageKey)).toBe(unreadableWorkspace);
  });
});
