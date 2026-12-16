import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

const ORIGIN = 'https://streeteye.com.br';

/**
 * Mantém title, description, Open Graph e canonical em sincronia com a rota.
 *
 * O app é renderizado no cliente, então quem recebe o link por WhatsApp ou
 * LinkedIn vê apenas o que está no <head> no momento do fetch — por isso as
 * tags do index.html descrevem a home e esta estratégia reescreve por rota
 * para quem navega (e para o prerender, que executa a navegação de verdade).
 */
@Injectable({ providedIn: 'root' })
export class SeoTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  // Injetado, não o global: durante o prerender não existe `document` no escopo.
  private readonly document = inject(DOCUMENT);

  override updateTitle(state: RouterStateSnapshot): void {
    const title = this.buildTitle(state);
    if (title) {
      this.title.setTitle(title);
      this.meta.updateTag({ property: 'og:title', content: title });
      this.meta.updateTag({ name: 'twitter:title', content: title });
    }

    const description = this.deepestData(state)?.['description'] as string | undefined;
    if (description) {
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ property: 'og:description', content: description });
      this.meta.updateTag({ name: 'twitter:description', content: description });
    }

    const url = `${ORIGIN}${state.url === '/' ? '/' : state.url.split('?')[0]}`;
    this.meta.updateTag({ property: 'og:url', content: url });
    this.setCanonical(url);
  }

  /** `data` não é herdado automaticamente; pega o da rota mais profunda que tiver. */
  private deepestData(state: RouterStateSnapshot): Record<string, unknown> | undefined {
    let route = state.root;
    let data: Record<string, unknown> | undefined;
    while (route) {
      if (route.data?.['description']) {
        data = route.data;
      }
      route = route.firstChild!;
    }
    return data;
  }

  private setCanonical(url: string): void {
    const head = this.document.head;
    let link = head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.rel = 'canonical';
      head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}
