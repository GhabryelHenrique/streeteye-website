import { Component, OnInit, OnDestroy, ElementRef, inject, ChangeDetectionStrategy } from '@angular/core';

interface Stat {
  value: string;
  label: string;
  description: string;
  icon: string;
}

interface CostRow {
  label: string;
  value: string;
  type: 'capex' | 'opex' | 'benefit' | 'net';
}

@Component({
  selector: 'app-financials',
  templateUrl: './financials.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './financials.scss',
})
export class FinancialsComponent implements OnInit, OnDestroy {
  private readonly el = inject(ElementRef);
  private observer?: IntersectionObserver;

  animated = false;

  readonly stats: Stat[] = [
    { value: '~14 meses', label: 'Payback', description: 'Retorno do investimento inicial', icon: '⏱️' },
    { value: '85%', label: 'ROI no 1º ano', description: 'Retorno sobre investimento após implantação', icon: '📈' },
    { value: 'R$ 614k', label: 'Retorno líquido/ano', description: 'Benefícios − custos operacionais', icon: '💰' },
    { value: 'R$ 960k', label: 'Benefícios brutos/ano', description: 'Para cidade com frota de ~400 ônibus', icon: '🏙️' },
  ];

  readonly costRows: CostRow[] = [
    { label: 'Hardware + instalação (400 ônibus)', value: 'R$ 720k', type: 'capex' },
    { label: 'Custo operacional anual (OpEx)', value: 'R$ 346k', type: 'opex' },
    { label: 'Benefícios brutos gerados/ano', value: 'R$ 960k', type: 'benefit' },
    { label: 'Retorno líquido anual', value: 'R$ 614k', type: 'net' },
  ];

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
