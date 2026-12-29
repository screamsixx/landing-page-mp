import { ChangeDetectionStrategy, Component, computed, output, signal } from '@angular/core';
import {
  COVERAGE_PLANS,
  CoverageCategory,
  InsuranceTypeId,
} from '../../data/insurance.data';

@Component({
  selector: 'app-coverages',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="soluciones" class="section">
      <div class="container">
        <div class="section-header centered">
          <span class="eyebrow">Soluciones integrales</span>
          <h2 class="section-title">Seguros y gestoría vehicular en un solo lugar</h2>
          <p class="section-subtitle">
            Protección diseñada para tu vehículo, salud, vida y hogar, acompañada de gestoría profesional en empadronamiento y trámites vehiculares.
          </p>
        </div>

        <div class="filter-bar" role="tablist" aria-label="Filtrar servicios por categoría">
          @for (tab of tabs; track tab.id) {
            <button
              type="button"
              role="tab"
              class="filter-tab"
              [class.active]="activeCategory() === tab.id"
              [attr.aria-selected]="activeCategory() === tab.id"
              (click)="activeCategory.set(tab.id)"
            >
              {{ tab.label }}
            </button>
          }
        </div>

        <div class="cards-grid">
          @for (plan of filteredPlans(); track plan.id) {
            <article class="coverage-card" [class.featured]="!!plan.highlight">
              <div class="card-top">
                <div class="icon-box" aria-hidden="true">
                  @switch (plan.icon) {
                    @case ('car') {
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M5 17h14M6 17l1.5-6h9L18 17M4 13l2-1m14 1l-2-1M7 17v2m10-2v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                    }
                    @case ('heart') {
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M12 21s-7-4.5-9.2-8.7C1.1 9 3 5 6.8 5c2.2 0 3.7 1.2 5.2 3 1.5-1.8 3-3 5.2-3C21 5 22.9 9 21.2 12.3 19 16.5 12 21 12 21z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                      </svg>
                    }
                    @case ('shield') {
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M12 3l8 3.5v6c0 5-3.4 8.7-8 10-4.6-1.3-8-5-8-10v-6L12 3z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                      </svg>
                    }
                    @case ('home') {
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                      </svg>
                    }
                    @case ('check-car') {
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M9 11l2 2 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <rect x="3" y="4" width="18" height="16" rx="2.5" stroke="currentColor" stroke-width="2"/>
                      </svg>
                    }
                    @case ('document') {
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                        <path d="M14 3v6h6M8 13h8M8 17h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                      </svg>
                    }
                  }
                </div>

                @if (plan.highlight) {
                  <span class="badge-highlight">{{ plan.highlight }}</span>
                } @else {
                  <span class="badge-category">{{ plan.categoryLabel }}</span>
                }
              </div>

              <h3>{{ plan.title }}</h3>
              <p class="tagline">{{ plan.tagline }}</p>

              <ul class="benefits">
                @for (benefit of plan.benefits; track benefit) {
                  <li>{{ benefit }}</li>
                }
              </ul>

              <div class="card-footer">
                <span class="advisor-note">Atención directa con Piter Pacheco</span>
                <button
                  type="button"
                  class="btn btn-outline btn-sm"
                  (click)="onSelect(plan.id)"
                >
                  Solicitar asesoría
                </button>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .filter-bar {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 0.6rem;
      margin-bottom: 2.5rem;
    }

    .filter-tab {
      background: var(--surface);
      border: 1px solid var(--slate-200);
      color: var(--slate-700);
      font-weight: 700;
      font-size: 0.9rem;
      padding: 0.55rem 1.25rem;
      border-radius: var(--radius-full);
      transition: all 0.18s ease;

      &:hover {
        border-color: var(--navy-900);
        color: var(--navy-900);
      }

      &.active {
        background: var(--navy-900);
        border-color: var(--navy-900);
        color: var(--white);
      }
    }

    .cards-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1.5rem;
    }

    .coverage-card {
      display: flex;
      flex-direction: column;
      background: var(--white);
      border: 1px solid var(--slate-200);
      border-radius: var(--radius-lg);
      padding: 1.75rem;
      box-shadow: var(--shadow-sm);
      transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;

      &:hover {
        transform: translateY(-4px);
        box-shadow: var(--shadow-md);
        border-color: rgba(15, 118, 110, 0.35);
      }

      &.featured {
        border-color: rgba(15, 118, 110, 0.35);
        background: linear-gradient(180deg, #ffffff 0%, #f7fcfb 100%);
      }
    }

    .card-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1.25rem;
    }

    .icon-box {
      width: 48px;
      height: 48px;
      border-radius: 14px;
      background: var(--teal-50);
      color: var(--teal-600);
      display: grid;
      place-items: center;
    }

    .badge-highlight {
      font-size: 0.75rem;
      font-weight: 700;
      color: #92400e;
      background: var(--gold-100);
      padding: 0.3rem 0.75rem;
      border-radius: var(--radius-full);
    }

    .badge-category {
      font-size: 0.75rem;
      font-weight: 700;
      color: var(--slate-600);
      background: var(--slate-100);
      padding: 0.3rem 0.75rem;
      border-radius: var(--radius-full);
    }

    h3 {
      margin: 0 0 0.5rem;
      font-size: 1.22rem;
      font-weight: 800;
      color: var(--navy-900);
    }

    .tagline {
      margin: 0 0 1.25rem;
      font-size: 0.925rem;
      color: var(--slate-600);
      line-height: 1.55;
    }

    .benefits {
      list-style: none;
      padding: 0;
      margin: 0 0 1.75rem;
      display: flex;
      flex-direction: column;
      gap: 0.55rem;
      flex: 1;

      li {
        position: relative;
        padding-left: 1.35rem;
        font-size: 0.885rem;
        color: var(--slate-700);

        &::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: var(--teal-600);
          font-weight: 800;
        }
      }
    }

    .card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding-top: 1.2rem;
      border-top: 1px solid var(--slate-200);
    }

    .advisor-note {
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--slate-500);
    }

    @media (max-width: 1024px) {
      .cards-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 640px) {
      .cards-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class CoveragesComponent {
  readonly selectCoverage = output<InsuranceTypeId>();

  protected readonly tabs: readonly { id: CoverageCategory; label: string }[] = [
    { id: 'all', label: 'Todos los servicios' },
    { id: 'seguros', label: 'Seguros' },
    { id: 'gestoria', label: 'Gestoría Vehicular' },
  ];

  protected readonly activeCategory = signal<CoverageCategory>('all');

  protected readonly filteredPlans = computed(() => {
    const category = this.activeCategory();
    return category === 'all'
      ? COVERAGE_PLANS
      : COVERAGE_PLANS.filter(plan => plan.category === category);
  });

  protected onSelect(id: InsuranceTypeId): void {
    this.selectCoverage.emit(id);
  }
}
