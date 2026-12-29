import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { CoveragesComponent } from './components/coverages/coverages.component';
import { ProcessAdvisorComponent } from './components/process-advisor/process-advisor.component';
import { PersonalCallComponent } from './components/personal-call/personal-call.component';
import { OfficeLocationComponent } from './components/office-location/office-location.component';
import { FaqComponent } from './components/faq/faq.component';
import { FooterComponent } from './components/footer/footer.component';
import { InsuranceTypeId } from './data/insurance.data';
import { ScrollService } from './services/scroll.service';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NavbarComponent,
    HeroComponent,
    CoveragesComponent,
    ProcessAdvisorComponent,
    PersonalCallComponent,
    OfficeLocationComponent,
    FaqComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
})
export class App {
  private readonly scroll = inject(ScrollService);

  protected readonly selectedInsurance = signal<InsuranceTypeId>('vehicular');

  protected onSelectCoverage(type: InsuranceTypeId): void {
    this.selectedInsurance.set(type);
    this.scroll.scrollTo('asesoria');
  }
}
