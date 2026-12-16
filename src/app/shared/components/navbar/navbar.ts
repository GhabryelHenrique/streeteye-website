import { Component, HostListener, signal, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, Router } from '@angular/router';

import { SectionNav } from '../../../core/services/section-nav';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, Icon],
  templateUrl: './navbar.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './navbar.scss',
})
export class NavbarComponent {
  private readonly router = inject(Router);
  private readonly sectionNav = inject(SectionNav);

  readonly scrolled    = signal(false);
  readonly menuOpen    = signal(false);
  readonly dropdownOpen = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 60);
  }

  toggleMenu(): void   { this.menuOpen.update((v) => !v); }
  closeMenu(): void    { this.menuOpen.set(false); this.dropdownOpen.set(false); }
  openDropdown(): void  { this.dropdownOpen.set(true); }
  closeDropdown(): void { this.dropdownOpen.set(false); }

  goTo(id: string): void {
    this.closeMenu();
    this.sectionNav.goTo(id);
  }

  goHome(): void {
    this.closeMenu();
    this.router.navigate(['/']);
  }
}
