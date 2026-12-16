import { Component, ChangeDetectionStrategy } from '@angular/core';

import { Icon } from '../../../../shared/components/icon/icon';

interface Segment {
  street: string;
  detail: string;
  score: number;
  status: string;
  ok: boolean;
}

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './hero.scss',
  imports: [Icon],
})
export class HeroComponent {
  /** Painel ilustrativo: nota de 1 (péssimo) a 5 (ótimo) por trecho, como no produto. */
  readonly segments: Segment[] = [
    { street: 'Av. João Naves de Ávila', detail: 'trecho 12 · 3 buracos', score: 2, status: 'O.S. aberta', ok: false },
    { street: 'Av. Rondon Pacheco', detail: 'trecho 4 · reparo de 09/12', score: 4, status: 'Reparo conferido', ok: true },
    { street: 'Av. Getúlio Vargas', detail: 'trecho 7 · 2 trincas', score: 3, status: 'Em observação', ok: false },
  ];

  /** Fatos medidos sobre os traçados reais das 131 linhas — não estimativas. */
  readonly stats = [
    { value: '1.124 km', label: 'malha de ônibus' },
    { value: '52×/ano', label: 'atualizações' },
    { value: '21 linhas', label: 'cobrem metade' },
    { value: '0 vídeos', label: 'na nuvem' },
  ];

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
