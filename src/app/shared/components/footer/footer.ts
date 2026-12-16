import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SectionNav } from '../../../core/services/section-nav';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './footer.scss',
})
export class FooterComponent {
  private readonly sectionNav = inject(SectionNav);

  readonly year = new Date().getFullYear();

  goTo(id: string): void {
    this.sectionNav.goTo(id);
  }
}
