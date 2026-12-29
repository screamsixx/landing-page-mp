import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BUSINESS_INFO, COVERAGE_PLANS, InsuranceTypeId } from '../../data/insurance.data';

@Component({
  selector: 'app-personal-call',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  template: `
    <section id="asesoria" class="section">
      <div class="container">
        <div class="section-header centered">
          <span class="eyebrow">Asesoría personalizada</span>
          <h2 class="section-title">Agenda tu llamada 1 a 1 con {{ business.advisorName }}</h2>
          <p class="section-subtitle">
            Platiquemos brevemente sobre el seguro o trámite vehicular que necesitas para presentarte opciones claras y sin compromiso.
          </p>
        </div>

        <div class="call-grid">
          <div class="info-card">
            <h3>¿Qué revisamos en la llamada?</h3>
            <p class="info-lead">
              En <strong>{{ business.brandName }}</strong> te atendemos directo, sin call centers ni rodeos:
            </p>

            <ul class="call-points">
              <li>
                <strong>Tus necesidades reales</strong>
                <span>Revisamos tu vehículo, familia o trámite para recomendarte exactamente lo que conviene.</span>
              </li>
              <li>
                <strong>Opciones en aseguradoras líderes</strong>
                <span>Te explicamos con claridad coberturas, deducibles y formas de pago disponibles.</span>
              </li>
              <li>
                <strong>Requisitos para gestoría vehicular</strong>
                <span>Si necesitas empadronamiento o trámites vehiculares, validamos tus documentos desde el inicio.</span>
              </li>
            </ul>

            <div class="direct-box">
              <div>
                <span class="direct-label">Teléfono / WhatsApp directo</span>
                <a [href]="business.phoneHref" class="direct-phone">{{ business.phoneDisplay }}</a>
              </div>
              <div class="direct-schedule">
                <span>{{ business.hoursWeekdays }}</span>
                <span>{{ business.hoursSaturday }}</span>
              </div>
            </div>

            <div class="direct-actions">
              <a [href]="business.whatsappHref" target="_blank" rel="noopener" class="btn btn-gold btn-sm">
                Escribir por WhatsApp
              </a>
              <a [href]="business.mapsHref" target="_blank" rel="noopener" class="btn btn-outline-light btn-sm">
                Ver en Google Maps
              </a>
            </div>
          </div>

          <div class="form-card">
            @if (submitted()) {
              <div class="success-state" role="status">
                <div class="success-icon" aria-hidden="true">✓</div>
                <h3>¡Llamada solicitada, {{ submittedName() }}!</h3>
                <p>
                  <strong>{{ business.advisorName }}</strong> se pondrá en contacto contigo en el horario
                  <strong>{{ submittedSchedule() }}</strong> para atender tu solicitud de
                  <strong>{{ selectedPlan().title }}</strong>.
                </p>
                <div class="success-actions">
                  <a [href]="business.whatsappHref" target="_blank" rel="noopener" class="btn btn-primary btn-sm">
                    Enviar WhatsApp ahora
                  </a>
                  <button type="button" class="btn btn-outline btn-sm" (click)="resetForm()">
                    Agendar otra consulta
                  </button>
                </div>
              </div>
            } @else {
              <h3>Solicita tu llamada personalizada</h3>
              <p class="form-intro">
                Déjanos tus datos y el horario en el que te resulte más cómodo conversar.
              </p>

              <form [formGroup]="callForm" (ngSubmit)="onSubmit()" novalidate>
                <div class="form-field">
                  <label for="insuranceType">Servicio de interés</label>
                  <select id="insuranceType" formControlName="insuranceType">
                    @for (plan of plans; track plan.id) {
                      <option [value]="plan.id">{{ plan.title }}</option>
                    }
                  </select>
                </div>

                <div class="form-field">
                  <label for="fullName">Nombre completo *</label>
                  <input
                    id="fullName"
                    type="text"
                    formControlName="fullName"
                    placeholder="Ej. Laura Martínez"
                  />
                  @if (callForm.controls.fullName.touched && callForm.controls.fullName.invalid) {
                    <span class="error">Ingresa tu nombre completo.</span>
                  }
                </div>

                <div class="form-row">
                  <div class="form-field">
                    <label for="phone">Teléfono / WhatsApp *</label>
                    <input
                      id="phone"
                      type="tel"
                      formControlName="phone"
                      placeholder="Ej. 668 123 4567"
                    />
                    @if (callForm.controls.phone.touched && callForm.controls.phone.invalid) {
                      <span class="error">Ingresa un teléfono válido.</span>
                    }
                  </div>

                  <div class="form-field">
                    <label for="email">Correo electrónico (opcional)</label>
                    <input
                      id="email"
                      type="email"
                      formControlName="email"
                      placeholder="tu@correo.com"
                    />
                    @if (callForm.controls.email.touched && callForm.controls.email.invalid) {
                      <span class="error">Ingresa un correo válido.</span>
                    }
                  </div>
                </div>

                <div class="form-field">
                  <label class="group-label">Horario preferido para la llamada</label>
                  <div class="schedule-grid">
                    @for (slot of scheduleSlots; track slot) {
                      <button
                        type="button"
                        class="slot-btn"
                        [class.active]="callForm.controls.schedule.value === slot"
                        (click)="callForm.controls.schedule.setValue(slot)"
                      >
                        {{ slot }}
                      </button>
                    }
                  </div>
                </div>

                <div class="form-field">
                  <label for="notes">Detalles opcionales (modelo de auto, tipo de trámite, etc.)</label>
                  <textarea
                    id="notes"
                    rows="3"
                    formControlName="notes"
                    placeholder="Cuéntanos brevemente qué necesitas asegurar o tramitar..."
                  ></textarea>
                </div>

                <button type="submit" class="btn btn-primary submit-btn">
                  Agendar llamada con {{ business.advisorName }}
                </button>

                <p class="privacy-note">
                  Sin spam ni compromisos. Tus datos se usan únicamente para contactarte.
                </p>
              </form>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .call-grid {
      display: grid;
      grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
      gap: 2rem;
      align-items: stretch;
    }

    .info-card {
      display: flex;
      flex-direction: column;
      background: linear-gradient(155deg, var(--navy-950) 0%, var(--navy-900) 60%, #103b4d 100%);
      color: var(--white);
      border-radius: var(--radius-lg);
      padding: 2.35rem;
      box-shadow: var(--shadow-lg);

      h3 {
        margin: 0 0 0.75rem;
        font-size: 1.4rem;
        font-weight: 800;
      }
    }

    .info-lead {
      margin: 0 0 1.75rem;
      font-size: 0.96rem;
      color: rgba(255, 255, 255, 0.8);
      line-height: 1.65;
    }

    .call-points {
      list-style: none;
      padding: 0;
      margin: 0 0 1.75rem;
      display: flex;
      flex-direction: column;
      gap: 1.2rem;
      flex: 1;

      li {
        position: relative;
        padding-left: 1.85rem;

        &::before {
          content: '✓';
          position: absolute;
          left: 0;
          top: 2px;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: rgba(20, 184, 166, 0.2);
          color: var(--teal-100);
          font-size: 0.78rem;
          font-weight: 800;
          display: grid;
          place-items: center;
        }

        strong {
          display: block;
          font-size: 0.96rem;
          color: var(--white);
          margin-bottom: 0.2rem;
        }

        span {
          display: block;
          font-size: 0.875rem;
          color: rgba(255, 255, 255, 0.74);
          line-height: 1.55;
        }
      }
    }

    .direct-box {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 1.15rem 1.35rem;
      border-radius: var(--radius-md);
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.14);
      margin-bottom: 1rem;
    }

    .direct-label {
      display: block;
      font-size: 0.78rem;
      color: rgba(255, 255, 255, 0.7);
    }

    .direct-phone {
      font-size: 1.18rem;
      font-weight: 800;
      color: var(--gold-400);
    }

    .direct-schedule {
      display: flex;
      flex-direction: column;
      font-size: 0.78rem;
      color: rgba(255, 255, 255, 0.74);
    }

    .direct-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .form-card {
      background: var(--white);
      border: 1px solid var(--slate-200);
      border-radius: var(--radius-lg);
      padding: 2.35rem;
      box-shadow: var(--shadow-md);

      h3 {
        margin: 0 0 0.45rem;
        font-size: 1.3rem;
        font-weight: 800;
        color: var(--navy-900);
      }
    }

    .form-intro {
      margin: 0 0 1.45rem;
      font-size: 0.92rem;
      color: var(--slate-600);
    }

    .form-row {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.9rem;
    }

    .form-field {
      margin-bottom: 1.05rem;

      label {
        display: block;
        font-size: 0.84rem;
        font-weight: 700;
        color: var(--slate-700);
        margin-bottom: 0.35rem;
      }

      input,
      select,
      textarea {
        width: 100%;
        padding: 0.75rem 0.9rem;
        border: 1.5px solid var(--slate-200);
        border-radius: var(--radius-sm);
        background: var(--surface);
        color: var(--slate-900);
        transition: border-color 0.16s ease, background-color 0.16s ease;

        &:focus {
          outline: none;
          border-color: var(--teal-600);
          background: var(--white);
        }
      }
    }

    .schedule-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 0.55rem;
    }

    .slot-btn {
      padding: 0.65rem 0.5rem;
      border-radius: var(--radius-sm);
      border: 1.5px solid var(--slate-200);
      background: var(--surface);
      color: var(--slate-700);
      font-size: 0.82rem;
      font-weight: 700;
      transition: all 0.16s ease;

      &:hover {
        border-color: var(--teal-600);
      }

      &.active {
        background: var(--teal-50);
        border-color: var(--teal-600);
        color: var(--teal-600);
      }
    }

    .error {
      display: block;
      margin-top: 0.3rem;
      font-size: 0.78rem;
      font-weight: 600;
      color: #dc2626;
    }

    .submit-btn {
      width: 100%;
      margin-top: 0.35rem;
    }

    .privacy-note {
      margin: 0.85rem 0 0;
      text-align: center;
      font-size: 0.78rem;
      color: var(--slate-500);
    }

    .success-state {
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: 0.9rem;
      padding-block: 1.5rem;

      p {
        margin: 0;
        color: var(--slate-600);
        max-width: 390px;
      }
    }

    .success-actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.75rem;
      margin-top: 0.4rem;
    }

    .success-icon {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: var(--teal-50);
      color: var(--teal-600);
      font-size: 1.75rem;
      font-weight: 800;
      display: grid;
      place-items: center;
    }

    @media (max-width: 960px) {
      .call-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 560px) {
      .info-card,
      .form-card {
        padding: 1.5rem;
      }

      .form-row,
      .schedule-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class PersonalCallComponent {
  private readonly fb = inject(FormBuilder);

  readonly preselectedType = input<InsuranceTypeId>('vehicular');

  protected readonly business = BUSINESS_INFO;
  protected readonly plans = COVERAGE_PLANS;
  protected readonly scheduleSlots = [
    'Mañana (9:00–13:00)',
    'Tarde (13:00–18:00)',
    'Sábado (9:00–14:00)',
  ] as const;

  protected readonly submitted = signal(false);
  protected readonly submittedName = signal('');
  protected readonly submittedSchedule = signal('');

  protected readonly callForm = this.fb.nonNullable.group({
    insuranceType: ['vehicular' as InsuranceTypeId, Validators.required],
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    phone: ['', [Validators.required, Validators.minLength(8)]],
    email: ['', [Validators.email]],
    schedule: ['Mañana (9:00–13:00)', Validators.required],
    notes: [''],
  });

  protected readonly selectedPlan = computed(() => {
    const id = this.callForm.controls.insuranceType.value;
    return this.plans.find(p => p.id === id) ?? this.plans[0];
  });

  constructor() {
    effect(() => {
      this.callForm.controls.insuranceType.setValue(this.preselectedType());
    });
  }

  protected onSubmit(): void {
    if (this.callForm.invalid) {
      this.callForm.markAllAsTouched();
      return;
    }
    this.submittedName.set(this.callForm.controls.fullName.value.trim());
    this.submittedSchedule.set(this.callForm.controls.schedule.value);
    this.submitted.set(true);
  }

  protected resetForm(): void {
    this.callForm.reset({
      insuranceType: this.preselectedType(),
      fullName: '',
      phone: '',
      email: '',
      schedule: 'Mañana (9:00–13:00)',
      notes: '',
    });
    this.submitted.set(false);
  }
}
