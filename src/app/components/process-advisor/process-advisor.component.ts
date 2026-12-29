import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BUSINESS_INFO, PROCESS_STEPS } from '../../data/insurance.data';

@Component({
  selector: 'app-process-advisor',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="metodologia" class="section section-muted">
      <div class="container">
        <div class="section-header centered">
          <span class="eyebrow">Nuestra metodología</span>
          <h2 class="section-title">Un proceso claro y ágil de principio a fin</h2>
          <p class="section-subtitle">
            Sin trámites confusos ni call centers: trato directo con {{ business.advisorName }} para elegir tu cobertura o resolver tu gestión vehicular.
          </p>
        </div>

        <div class="steps-grid">
          @for (step of steps; track step.number) {
            <article class="step-card">
              <span class="step-num">{{ step.number }}</span>
              <h3>{{ step.title }}</h3>
              <p>{{ step.description }}</p>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .steps-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1.5rem;
    }

    .step-card {
      background: var(--white);
      border: 1px solid var(--slate-200);
      border-radius: var(--radius-lg);
      padding: 2rem;
      box-shadow: var(--shadow-sm);

      h3 {
        margin: 0.9rem 0 0.55rem;
        font-size: 1.18rem;
        font-weight: 800;
        color: var(--navy-900);
      }

      p {
        margin: 0;
        font-size: 0.94rem;
        color: var(--slate-600);
        line-height: 1.65;
      }
    }

    .step-num {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      border-radius: 12px;
      background: var(--navy-900);
      color: var(--gold-400);
      font-weight: 800;
      font-size: 0.95rem;
    }

    @media (max-width: 960px) {
      .steps-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ProcessAdvisorComponent {
  protected readonly business = BUSINESS_INFO;
  protected readonly steps = PROCESS_STEPS;
}
