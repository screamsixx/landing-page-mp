import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { BUSINESS_INFO } from '../../data/insurance.data';

@Component({
  selector: 'app-office-location',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="ubicacion" class="section section-muted">
      <div class="container">
        <div class="location-banner">
          <div class="location-copy">
            <span class="banner-tag">Atención presencial · {{ business.city }}</span>
            <h2>{{ business.officeTitle }}</h2>
            <p class="address">{{ business.addressShort }}</p>
            <p class="reference">{{ business.addressReference }}</p>

            <div class="location-meta">
              <div class="meta-block">
                <strong>Horarios de atención</strong>
                <span>{{ business.hoursWeekdays }}</span>
                <span>{{ business.hoursSaturday }}</span>
                <span>{{ business.hoursSunday }}</span>
              </div>
              <div class="meta-block">
                <strong>Comodidades en oficina</strong>
                @for (amenity of business.amenities; track amenity) {
                  <span>✓ {{ amenity }}</span>
                }
              </div>
            </div>

            <div class="location-actions">
              <a [href]="business.mapsHref" target="_blank" rel="noopener" class="btn btn-gold">
                Cómo llegar en Google Maps
              </a>
              <a [href]="business.phoneHref" class="btn btn-outline-light">
                Llamar {{ business.phoneDisplay }}
              </a>
            </div>
          </div>

          <div class="map-wrapper">
            <iframe
              class="map-iframe"
              [src]="safeMapUrl"
              title="Ubicación de MP Seguros en Los Mochis, Sinaloa"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .location-banner {
      display: grid;
      grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
      gap: 2.5rem;
      align-items: stretch;
      padding: 2.75rem;
      border-radius: var(--radius-lg);
      background: linear-gradient(135deg, var(--navy-950) 0%, var(--navy-900) 55%, #103b4d 100%);
      color: var(--white);
      box-shadow: var(--shadow-lg);

      h2 {
        margin: 0.45rem 0 0.7rem;
        font-size: clamp(1.6rem, 2.8vw, 2.15rem);
        font-weight: 800;
        color: var(--white);
      }
    }

    .location-copy {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .banner-tag {
      display: inline-block;
      font-size: 0.78rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--teal-100);
    }

    .address {
      margin: 0 0 0.35rem;
      font-size: 1rem;
      font-weight: 600;
      color: var(--white);
    }

    .reference {
      margin: 0 0 1.4rem;
      font-size: 0.92rem;
      color: rgba(255, 255, 255, 0.78);
    }

    .location-meta {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1.25rem;
      padding-block: 1.2rem 1.5rem;
      border-top: 1px solid rgba(255, 255, 255, 0.14);
    }

    .meta-block {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;

      strong {
        font-size: 0.85rem;
        color: var(--gold-400);
        margin-bottom: 0.15rem;
      }

      span {
        font-size: 0.85rem;
        color: rgba(255, 255, 255, 0.82);
      }
    }

    .location-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .map-wrapper {
      min-height: 330px;
      border-radius: var(--radius-md);
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.18);
      background: var(--navy-800);
    }

    .map-iframe {
      width: 100%;
      height: 100%;
      min-height: 330px;
      border: 0;
      display: block;
    }

    @media (max-width: 960px) {
      .location-banner {
        grid-template-columns: 1fr;
        padding: 1.75rem;
      }

      .location-meta {
        grid-template-columns: 1fr;
        gap: 1rem;
      }
    }
  `,
})
export class OfficeLocationComponent {
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly business = BUSINESS_INFO;
  protected readonly safeMapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    BUSINESS_INFO.mapsEmbedUrl
  );
}
