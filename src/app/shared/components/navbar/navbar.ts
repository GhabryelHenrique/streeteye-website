import { Component, HostListener, signal, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './navbar.scss',
})
export class NavbarComponent {
  private readonly router = inject(Router);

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

  /** Scroll to a section on home, or navigate home + fragment from sub-pages. */
  goTo(id: string): void {
    this.closeMenu();
    if (this.router.url === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      this.router.navigate(['/'], { fragment: id });
    }
  }

  goHome(): void {
    this.closeMenu();
    this.router.navigate(['/']);
  }
}
