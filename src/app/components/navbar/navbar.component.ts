import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { BUSINESS_INFO } from '../../data/insurance.data';
import { ScrollService, SectionId } from '../../services/scroll.service';

@Component({
  selector: 'app-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="navbar">
      <div class="container nav-inner">
        <button type="button" class="brand nav-link-btn" (click)="navigateTo('inicio')">
          <span class="brand-mark" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L4 5.5V11.5C4 16.8 7.4 21.4 12 22.8C16.6 21.4 20 16.8 20 11.5V5.5L12 2Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
              <path d="M9 12.2L11 14.2L15.5 9.7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
          <span class="brand-text">
            <strong>MP</strong> Seguros
          </span>
        </button>

        <nav class="nav-links" aria-label="Navegación principal">
          <button type="button" class="nav-link-btn" (click)="navigateTo('soluciones')">Soluciones</button>
          <button type="button" class="nav-link-btn" (click)="navigateTo('metodologia')">Metodología</button>
          <button type="button" class="nav-link-btn" (click)="navigateTo('asesoria')">Asesoría</button>
          <button type="button" class="nav-link-btn" (click)="navigateTo('ubicacion')">Ubicación</button>
          <button type="button" class="nav-link-btn" (click)="navigateTo('preguntas')">Preguntas</button>
        </nav>

        <div class="nav-actions">
          <a [href]="business.phoneHref" class="phone-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            {{ business.phoneDisplay }}
          </a>
          <button type="button" class="btn btn-primary btn-sm" (click)="navigateTo('asesoria')">
            Agendar llamada
          </button>
        </div>

        <button
          type="button"
          class="menu-toggle"
          [attr.aria-expanded]="menuOpen()"
          aria-label="Abrir menú de navegación"
          (click)="toggleMenu()"
        >
          @if (menuOpen()) {
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          } @else {
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          }
        </button>
      </div>

      @if (menuOpen()) {
        <div class="mobile-menu">
          <div class="container mobile-menu-inner">
            <button type="button" class="nav-link-btn" (click)="navigateTo('soluciones')">Soluciones</button>
            <button type="button" class="nav-link-btn" (click)="navigateTo('metodologia')">Metodología</button>
            <button type="button" class="nav-link-btn" (click)="navigateTo('asesoria')">Asesoría personalizada</button>
            <button type="button" class="nav-link-btn" (click)="navigateTo('ubicacion')">Oficina en Los Mochis</button>
            <button type="button" class="nav-link-btn" (click)="navigateTo('preguntas')">Preguntas frecuentes</button>
            <a [href]="business.phoneHref" (click)="closeMenu()">Tel. {{ business.phoneDisplay }}</a>
            <button type="button" class="btn btn-primary" (click)="navigateTo('asesoria')">
              Agendar llamada
            </button>
          </div>
        </div>
      }
    </header>
  `,
  styles: `
    .navbar {
      position: sticky;
      top: 0;
      z-index: 100;
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--slate-200);
    }

    .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 76px;
      gap: 1.5rem;
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 0.65rem;
      font-size: 1.2rem;
      color: var(--navy-900);
      letter-spacing: -0.02em;
    }

    .brand-mark {
      width: 38px;
      height: 38px;
      border-radius: 11px;
      background: linear-gradient(135deg, var(--navy-900), var(--teal-600));
      color: var(--white);
      display: grid;
      place-items: center;
      box-shadow: 0 6px 16px rgba(11, 31, 58, 0.18);
    }

    .brand-text strong {
      font-weight: 800;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      font-size: 0.925rem;
      font-weight: 600;
      color: var(--slate-600);

      button:hover {
        color: var(--teal-600);
      }
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 1.15rem;
    }

    .phone-link {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      font-size: 0.9rem;
      font-weight: 700;
      color: var(--navy-900);

      &:hover {
        color: var(--teal-600);
      }
    }

    .menu-toggle {
      display: none;
      background: transparent;
      border: 1px solid var(--slate-200);
      border-radius: var(--radius-sm);
      padding: 0.45rem;
      color: var(--navy-900);
    }

    .mobile-menu {
      background: var(--white);
      border-top: 1px solid var(--slate-200);
      padding-block: 1.25rem 1.5rem;
      box-shadow: var(--shadow-md);
    }

    .mobile-menu-inner {
      display: flex;
      flex-direction: column;
      gap: 0.9rem;

      button:not(.btn),
      a {
        font-weight: 600;
        color: var(--navy-900);
        padding-block: 0.25rem;
      }
    }

    @media (max-width: 1024px) {
      .nav-links,
      .nav-actions {
        display: none;
      }

      .menu-toggle {
        display: inline-flex;
      }
    }
  `,
})
export class NavbarComponent {
  private readonly scroll = inject(ScrollService);

  protected readonly business = BUSINESS_INFO;
  protected readonly menuOpen = signal(false);

  protected navigateTo(sectionId: SectionId): void {
    this.closeMenu();
    this.scroll.scrollTo(sectionId);
  }

  protected toggleMenu(): void {
    this.menuOpen.update(open => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
