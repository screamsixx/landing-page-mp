import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BUSINESS_INFO } from '../../data/insurance.data';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer">
      <div class="container footer-grid">
        <div class="footer-brand">
          <div class="brand-row">
            <span class="brand-dot" aria-hidden="true"></span>
            <strong>{{ business.brandName }}</strong>
          </div>
          <p>
            {{ business.category }} en {{ business.city }}. Atención directa con
            {{ business.advisorName }} en oficina, teléfono y WhatsApp.
          </p>
        </div>

        <div class="footer-col">
          <h4>Soluciones</h4>
          <button type="button" class="nav-link-btn" (click)="scroll.scrollTo('soluciones')">Seguros vehiculares</button>
          <button type="button" class="nav-link-btn" (click)="scroll.scrollTo('soluciones')">Vida y gastos médicos</button>
          <button type="button" class="nav-link-btn" (click)="scroll.scrollTo('soluciones')">Seguro de hogar</button>
          <button type="button" class="nav-link-btn" (click)="scroll.scrollTo('soluciones')">Empadronamiento y trámites</button>
        </div>

        <div class="footer-col">
          <h4>{{ business.officeTitle }}</h4>
          <span>{{ business.addressShort }}</span>
          <span>A un lado de Tortas y Tortas</span>
          <a [href]="business.mapsHref" target="_blank" rel="noopener">Abrir en Google Maps →</a>
        </div>

        <div class="footer-col">
          <h4>Contacto y horario</h4>
          <a [href]="business.phoneHref">Tel / WhatsApp: {{ business.phoneDisplay }}</a>
          <span>{{ business.hoursWeekdays }}</span>
          <span>{{ business.hoursSaturday }}</span>
          <span>{{ business.hoursSunday }}</span>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="container bottom-inner">
          <span>© {{ year }} {{ business.brandName }} · {{ business.advisorName }} · {{ business.city }}.</span>
          <span>Seguros vehiculares, protección personal y gestoría vehicular.</span>
        </div>
      </div>
    </footer>
  `,
  styles: `
    .footer {
      background: var(--navy-950);
      color: rgba(255, 255, 255, 0.78);
      padding-top: 4.5rem;
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 1.3fr repeat(3, minmax(0, 1fr));
      gap: 2.5rem;
      padding-bottom: 3.5rem;
    }

    .brand-row {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      color: var(--white);
      font-size: 1.2rem;
      margin-bottom: 0.85rem;
    }

    .brand-dot {
      width: 12px;
      height: 12px;
      border-radius: 4px;
      background: linear-gradient(135deg, var(--teal-500), var(--gold-400));
    }

    .footer-brand p {
      margin: 0;
      font-size: 0.9rem;
      line-height: 1.65;
      max-width: 310px;
    }

    .footer-col {
      display: flex;
      flex-direction: column;
      gap: 0.55rem;

      h4 {
        margin: 0 0 0.45rem;
        color: var(--white);
        font-size: 0.95rem;
        font-weight: 700;
      }

      a,
      button,
      span {
        font-size: 0.88rem;
        color: rgba(255, 255, 255, 0.7);
      }

      a:hover,
      button:hover {
        color: var(--gold-400);
      }
    }

    .footer-bottom {
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding-block: 1.4rem;
    }

    .bottom-inner {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 0.75rem;
      font-size: 0.8rem;
      color: rgba(255, 255, 255, 0.55);
    }

    @media (max-width: 900px) {
      .footer-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 560px) {
      .footer-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class FooterComponent {
  protected readonly scroll = inject(ScrollService);
  protected readonly business = BUSINESS_INFO;
  protected readonly year = new Date().getFullYear();
}
