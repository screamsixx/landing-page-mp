import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FAQ_ITEMS } from '../../data/insurance.data';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-faq',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="preguntas" class="section">
      <div class="container faq-layout">
        <div class="faq-intro">
          <span class="eyebrow">Preguntas frecuentes</span>
          <h2 class="section-title">Información clara antes de tomar una decisión</h2>
          <p class="section-subtitle">
            Si tienes una duda específica sobre coberturas, deducibles o requisitos de gestoría vehicular,
            agenda una llamada personalizada y con gusto te orientamos.
          </p>
          <button type="button" class="btn btn-outline" (click)="scroll.scrollTo('asesoria')">
            Agendar llamada
          </button>
        </div>

        <div class="faq-list">
          @for (item of items; track item.question; let i = $index) {
            <div class="faq-item" [class.open]="openIndex() === i">
              <button
                type="button"
                class="faq-trigger"
                [attr.aria-expanded]="openIndex() === i"
                (click)="toggle(i)"
              >
                <span>{{ item.question }}</span>
                <span class="plus" aria-hidden="true">{{ openIndex() === i ? '−' : '+' }}</span>
              </button>

              @if (openIndex() === i) {
                <div class="faq-body">
                  <p>{{ item.answer }}</p>
                </div>
              }
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .faq-layout {
      display: grid;
      grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
      gap: 3.5rem;
      align-items: start;
    }

    .faq-intro .btn {
      margin-top: 1.5rem;
    }

    .faq-list {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }

    .faq-item {
      border: 1px solid var(--slate-200);
      border-radius: var(--radius-md);
      background: var(--white);
      transition: border-color 0.18s ease, box-shadow 0.18s ease;

      &.open {
        border-color: var(--teal-600);
        box-shadow: var(--shadow-sm);
      }
    }

    .faq-trigger {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      text-align: left;
      background: transparent;
      border: 0;
      padding: 1.25rem 1.4rem;
      font-weight: 700;
      font-size: 1rem;
      color: var(--navy-900);
    }

    .plus {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: var(--surface);
      color: var(--teal-600);
      display: grid;
      place-items: center;
      font-size: 1.15rem;
      flex-shrink: 0;
    }

    .faq-body {
      padding: 0 1.4rem 1.25rem;

      p {
        margin: 0;
        font-size: 0.94rem;
        color: var(--slate-600);
        line-height: 1.65;
      }
    }

    @media (max-width: 900px) {
      .faq-layout {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
    }
  `,
})
export class FaqComponent {
  protected readonly scroll = inject(ScrollService);
  protected readonly items = FAQ_ITEMS;
  protected readonly openIndex = signal<number | null>(0);

  protected toggle(index: number): void {
    this.openIndex.update(current => (current === index ? null : index));
  }
}
