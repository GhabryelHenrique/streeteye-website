import { Component, OnInit, OnDestroy, ElementRef, inject, ChangeDetectionStrategy } from '@angular/core';

import { Icon, IconName } from '../../../../shared/components/icon/icon';

interface Bar {
  label: string;
  detail: string;
  perYear: number;
  shown: string;
  highlight?: boolean;
}

interface Value {
  icon: IconName;
  title: string;
  description: string;
}

/**
 * Seção de valor para o município.
 *
 * Substitui o "impacto financeiro" da v1.0 (payback de ~14 meses, ROI de 85%,
 * frota de 400 ônibus): aqueles números somavam benefícios da cidade e das
 * concessionárias contra o custo da StreetEye, e o plano v1.1 os retirou. O
 * site público mostra o que é verificável — a frequência — e o modelo de
 * cobrança, sem preço: a proposta é dimensionada por cidade.
 */
@Component({
  selector: 'app-financials',
  templateUrl: './financials.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './financials.scss',
  imports: [Icon],
})
export class FinancialsComponent implements OnInit, OnDestroy {
  private readonly el = inject(ElementRef);
  private observer?: IntersectionObserver;

  animated = false;

  private static readonly MAX = 52;

  readonly bars: Bar[] = [
    { label: 'StreetEye', detail: 'frota de ônibus, toda semana', perYear: 52, shown: '52', highlight: true },
    { label: 'Plataformas de referência', detail: 'levantamento por veículo dedicado', perYear: 2, shown: '1–2' },
    { label: 'Vistoria manual', detail: 'equipe em campo, por amostragem', perYear: 1, shown: '≤ 1' },
  ];

  readonly values: Value[] = [
    {
      icon: 'clock',
      title: 'Detecção precoce',
      description:
        'O defeito entra no mapa na semana em que surge. Selar a fissura nesse momento custa até 4× menos do que refazer a base da pista depois.',
    },
    {
      icon: 'search-check',
      title: 'Reparo conferido',
      description:
        'Cada ordem de serviço fechada é verificada nas passagens seguintes. Pagamento por serviço não executado ou refeito deixa de passar despercebido.',
    },
    {
      icon: 'clipboard-check',
      title: 'Prioridades prontas',
      description:
        'A secretaria recebe a nota de cada trecho e a fila de reparos ordenada por gravidade × fluxo, sem mobilizar equipe de vistoria.',
    },
  ];

  width(bar: Bar): string {
    // Largura mínima para a barra de 1–2 ainda ser visível ao lado da de 52.
    return `${Math.max((bar.perYear / FinancialsComponent.MAX) * 100, 1.5)}%`;
  }

  ngOnInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !this.animated) {
          this.animated = true;
        }
      },
      { threshold: 0.2 },
    );
    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
