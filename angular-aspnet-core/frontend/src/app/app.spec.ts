import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { translationProviders } from './i18n/translations';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [...translationProviders, provideRouter(routes, withComponentInputBinding())],
    })
      .compileComponents();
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
      ['en', 'Knowledge', 'Session only'],
      ['de', 'Wissen', 'Nur für diese Sitzung'],
      ['en', 'Knowledge', 'Session only'],
    ]) {
      await router.navigateByUrl(`/${locale}/knowledge`);
      await fixture.whenStable();
      expect(document.documentElement.lang).toBe(locale);
      expect(compiled.querySelector('h1')?.textContent).toBe(title);
      expect(compiled.querySelectorAll('header nav a')).toHaveLength(4);
      expect(compiled.querySelector('a[aria-current="page"]')?.getAttribute('lang')).toBe(locale);
      expect(compiled.querySelector('footer [role="status"]')?.textContent?.trim()).toBe(status);
    }
  });
});
