import { Injectable } from '@angular/core';

export type SectionId =
  | 'inicio'
  | 'soluciones'
  | 'metodologia'
  | 'asesoria'
  | 'ubicacion'
  | 'preguntas';

@Injectable({ providedIn: 'root' })
export class ScrollService {
  scrollTo(sectionId: SectionId): void {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
