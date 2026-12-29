import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App (MP Seguros Landing Page)', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the landing page', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display MP Seguros, Piter Pacheco, Oficina en Los Mochis, and no hash URLs', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const text = compiled.textContent ?? '';

    expect(text).toContain('MP Seguros');
    expect(text).toContain('Piter Pacheco');
    expect(text).toContain('668 232 3267');
    expect(text).toContain('Oficina en Los Mochis');
    expect(text).not.toContain('Oficina en Montebello Residencial');
    expect(text).not.toContain('CNSF');

    expect(compiled.querySelectorAll('a[href^="#"]').length).toBe(0);
    expect(compiled.querySelector('#ubicacion iframe')).toBeTruthy();
    expect(compiled.querySelector('#resenas')).toBeNull();
    expect(compiled.querySelector('#soluciones')).toBeTruthy();
    expect(compiled.querySelector('#metodologia')).toBeTruthy();
    expect(compiled.querySelector('#asesoria')).toBeTruthy();
    expect(compiled.querySelector('#ubicacion')).toBeTruthy();
    expect(compiled.querySelector('#preguntas')).toBeTruthy();
  });

  it('should filter services by Seguros and Gestoría Vehicular', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelectorAll('.coverage-card').length).toBe(6);

    const tabs = Array.from(compiled.querySelectorAll<HTMLButtonElement>('.filter-tab'));
    const gestoriaTab = tabs.find(t => t.textContent?.includes('Gestoría'));
    gestoriaTab?.click();
    fixture.detectChanges();

    expect(compiled.querySelectorAll('.coverage-card').length).toBe(2);
  });

  it('should show confirmation after scheduling a personalized call', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    const nameInput = compiled.querySelector<HTMLInputElement>('#fullName')!;
    const phoneInput = compiled.querySelector<HTMLInputElement>('#phone')!;

    nameInput.value = 'Laura Martínez';
    nameInput.dispatchEvent(new Event('input'));
    phoneInput.value = '6681234567';
    phoneInput.dispatchEvent(new Event('input'));

    compiled.querySelector<HTMLFormElement>('#asesoria form')!.dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    expect(compiled.querySelector('.success-state')?.textContent).toContain('Laura Martínez');
    expect(compiled.querySelector('.success-state')?.textContent).toContain('Piter Pacheco');
  });
});
