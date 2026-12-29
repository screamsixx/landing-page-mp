import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BUSINESS_INFO, PARTNER_INSURERS } from '../../data/insurance.data';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="inicio" class="hero">
      <div class="hero-glow" aria-hidden="true"></div>
      <div class="container hero-grid">
        <div class="hero-copy">
          <span class="location-pill">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11z" stroke="currentColor" stroke-width="2"/>
              <circle cx="12" cy="10" r="2.5" stroke="currentColor" stroke-width="2"/>
            </svg>
            {{ business.city }} · {{ business.category }}
          </span>

          <h1>
            Protección patrimonial y gestoría vehicular con asesoría <em>clara</em> y cercana.
          </h1>

          <p class="hero-lead">
            En <strong>{{ business.brandName }}</strong> te respaldamos en la contratación de seguros
            vehiculares, de vida, gastos médicos y hogar, además de gestionar tu empadronamiento y trámites
            vehiculares en Los Mochis con trato directo y respuesta oportuna.
          </p>

          <div class="hero-cta">
            <button type="button" class="btn btn-gold" (click)="scroll.scrollTo('asesoria')">
              Agendar llamada personalizada
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <a [href]="business.whatsappHref" target="_blank" rel="noopener" class="btn btn-outline-light">
              WhatsApp {{ business.phoneDisplay }}
            </a>
          </div>

          <div class="hero-metrics">
            <div class="metric">
              <strong>{{ business.rating }} ★</strong>
              <span>Valoración en Google Maps</span>
            </div>
            <div class="metric">
              <strong>Atención integral</strong>
              <span>Seguros y gestoría en un solo lugar</span>
            </div>
            <div class="metric">
              <strong>Trato directo</strong>
              <span>En oficina, teléfono y WhatsApp</span>
            </div>
          </div>
        </div>

        <aside class="hero-card" aria-label="Perfil del asesor Piter Pacheco">
          <div class="advisor-header">
            <div class="advisor-avatar" aria-hidden="true">{{ business.advisorInitials }}</div>
            <div>
              <p class="advisor-name">{{ business.advisorName }}</p>
              <p class="advisor-role">{{ business.advisorRole }} · {{ business.brandName }}</p>
            </div>
          </div>

          <div class="snapshot-list">
            <div class="snapshot-item">
              <span class="check" aria-hidden="true">✓</span>
              <div>
                <strong>Asesoría objetiva y sin rodeos</strong>
                <p>Comparamos coberturas y deducibles entre aseguradoras líderes para que elijas con seguridad.</p>
              </div>
            </div>
            <div class="snapshot-item">
              <span class="check" aria-hidden="true">✓</span>
              <div>
                <strong>Gestoría y trámites vehiculares</strong>
                <p>Empadronamiento y trámites vehiculares resueltos con orden, claridad y ahorro de tiempo.</p>
              </div>
            </div>
            <div class="snapshot-item">
              <span class="check" aria-hidden="true">✓</span>
              <div>
                <strong>{{ business.officeTitle }}</strong>
                <p>A un lado de Tortas y Tortas, con estacionamiento propio sin costo.</p>
              </div>
            </div>
          </div>

          <div class="snapshot-footer">
            <div>
              <span class="mini-label">Contacto directo</span>
              <a [href]="business.phoneHref" class="card-phone">{{ business.phoneDisplay }}</a>
            </div>
            <button type="button" class="btn btn-primary btn-sm" (click)="scroll.scrollTo('asesoria')">
              Agendar llamada
            </button>
          </div>
        </aside>
      </div>
    </section>

    <section class="partners" aria-label="Aseguradoras con las que trabajamos">
      <div class="container partners-inner">
        <span class="partners-label">Respaldo con aseguradoras líderes</span>
        <div class="partners-list">
          @for (partner of partners; track partner) {
            <span class="partner-pill">{{ partner }}</span>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .hero {
      position: relative;
      overflow: hidden;
      background: linear-gradient(145deg, var(--navy-950) 0%, var(--navy-900) 55%, #0e3447 100%);
      color: var(--white);
      padding-block: 5.25rem 5.75rem;
    }

    .hero-glow {
      position: absolute;
      inset: -20% -10% auto auto;
      width: 560px;
      height: 560px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(20, 184, 166, 0.22) 0%, rgba(20, 184, 166, 0) 70%);
      pointer-events: none;
    }

    .hero-grid {
      position: relative;
      display: grid;
      grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
      gap: 3.5rem;
      align-items: center;
    }

    .location-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.4rem 0.95rem;
      border-radius: var(--radius-full);
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.16);
      font-size: 0.825rem;
      font-weight: 600;
      color: var(--teal-100);
      margin-bottom: 1.35rem;
    }

    h1 {
      margin: 0 0 1.35rem;
      font-size: clamp(2.25rem, 4.2vw, 3.45rem);
      font-weight: 800;
      line-height: 1.09;
      letter-spacing: -0.03em;

      em {
        font-family: var(--font-serif);
        font-style: italic;
        font-weight: 400;
        color: var(--gold-400);
      }
    }

    .hero-lead {
      margin: 0 0 2rem;
      font-size: 1.06rem;
      color: rgba(255, 255, 255, 0.82);
      max-width: 560px;
      line-height: 1.72;
    }

    .hero-cta {
      display: flex;
      flex-wrap: wrap;
      gap: 0.9rem;
      margin-bottom: 2.75rem;
    }

    .hero-metrics {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1.25rem;
      padding-top: 1.75rem;
      border-top: 1px solid rgba(255, 255, 255, 0.14);
    }

    .metric {
      strong {
        display: block;
        font-size: 1.25rem;
        font-weight: 800;
        color: var(--white);
        line-height: 1.25;
        margin-bottom: 0.15rem;
      }

      span {
        font-size: 0.82rem;
        color: rgba(255, 255, 255, 0.7);
      }
    }

    .hero-card {
      background: rgba(255, 255, 255, 0.98);
      color: var(--slate-900);
      border-radius: var(--radius-lg);
      padding: 2rem;
      box-shadow: var(--shadow-lg);
      border: 1px solid rgba(255, 255, 255, 0.25);
    }

    .advisor-header {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding-bottom: 1.4rem;
      border-bottom: 1px solid var(--slate-200);
      margin-bottom: 1.4rem;
    }

    .advisor-avatar {
      width: 54px;
      height: 54px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--navy-900), var(--teal-600));
      color: var(--white);
      font-weight: 800;
      font-size: 1.1rem;
      display: grid;
      place-items: center;
      flex-shrink: 0;
    }

    .advisor-name {
      margin: 0;
      font-weight: 800;
      font-size: 1.08rem;
      color: var(--navy-900);
    }

    .advisor-role {
      margin: 0.15rem 0 0;
      font-size: 0.85rem;
      color: var(--slate-600);
    }

    .snapshot-list {
      display: flex;
      flex-direction: column;
      gap: 1.1rem;
      margin-bottom: 1.65rem;
    }

    .snapshot-item {
      display: flex;
      gap: 0.85rem;
      align-items: flex-start;

      strong {
        display: block;
        font-size: 0.95rem;
        color: var(--navy-900);
      }

      p {
        margin: 0.15rem 0 0;
        font-size: 0.875rem;
        color: var(--slate-600);
        line-height: 1.5;
      }
    }

    .check {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: var(--teal-50);
      color: var(--teal-600);
      font-weight: 800;
      font-size: 0.8rem;
      display: grid;
      place-items: center;
      flex-shrink: 0;
      margin-top: 2px;
    }

    .snapshot-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      padding: 1rem 1.15rem;
      background: var(--surface);
      border-radius: var(--radius-md);
      border: 1px solid var(--slate-200);
    }

    .mini-label {
      display: block;
      font-size: 0.75rem;
      color: var(--slate-500);
      font-weight: 600;
    }

    .card-phone {
      font-size: 1rem;
      font-weight: 800;
      color: var(--navy-900);

      &:hover {
        color: var(--teal-600);
      }
    }

    .partners {
      background: var(--surface);
      border-bottom: 1px solid var(--slate-200);
      padding-block: 1.6rem;
    }

    .partners-inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1.25rem;
    }

    .partners-label {
      font-size: 0.8125rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--slate-500);
    }

    .partners-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.65rem;
    }

    .partner-pill {
      font-size: 0.875rem;
      font-weight: 700;
      color: var(--navy-800);
      background: var(--white);
      border: 1px solid var(--slate-200);
      padding: 0.4rem 0.9rem;
      border-radius: var(--radius-full);
    }

    @media (max-width: 960px) {
      .hero {
        padding-block: 3.75rem 4.25rem;
      }

      .hero-grid {
        grid-template-columns: 1fr;
        gap: 2.5rem;
      }
    }

    @media (max-width: 560px) {
      .hero-metrics {
        grid-template-columns: 1fr;
      }

      .snapshot-footer {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  `,
})
export class HeroComponent {
  protected readonly scroll = inject(ScrollService);
  protected readonly business = BUSINESS_INFO;
  protected readonly partners = PARTNER_INSURERS;
}
