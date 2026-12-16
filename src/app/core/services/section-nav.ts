import { Service, inject } from '@angular/core';
import { Router } from '@angular/router';

/**
 * Navega até uma seção da home a partir de qualquer rota.
 *
 * As seções (#tecnologia, #piloto, #mapa, …) só existem na home, mas navbar e
 * footer aparecem também em /software e /hardware. Âncoras puras (`href="#id"`)
 * simplesmente não fazem nada nessas rotas — era o caso do footer.
 */
@Service()
export class SectionNav {
  private readonly router = inject(Router);

  goTo(id: string): void {
    if (this.router.url.split('#')[0] === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      this.router.navigate(['/'], { fragment: id });
    }
  }
}
