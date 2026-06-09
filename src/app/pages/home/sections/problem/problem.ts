import { Component, ChangeDetectionStrategy } from '@angular/core';

interface Problem {
  icon: string;
  title: string;
  description: string;
  stat: string;
  statLabel: string;
}

@Component({
  selector: 'app-problem',
  templateUrl: './problem.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './problem.scss',
})
export class ProblemComponent {
  readonly problems: Problem[] = [
    {
      icon: '⏳',
      title: 'Manutenção reativa',
      description:
        'O município descobre um problema nas vias por reclamação, vistoria manual ou acidente — todos lentos e tardios. Em avenidas como João Naves de Ávila, um buraco pode ficar dias sem ação.',
      stat: 'Dias',
      statLabel: 'entre surgimento e reparo',
    },
    {
      icon: '💸',
      title: 'Custo crescente',
      description:
        'Selar uma fissura cedo é barato. Refazer a base do pavimento depois que ela falha custa até 4× mais. A identificação tardia transforma pequenos defeitos em obras caras e emergenciais.',
      stat: '4×',
      statLabel: 'custo de correção tardia',
    },
    {
      icon: '⚖️',
      title: 'Risco jurídico',
      description:
        'Acidentes causados por má conservação geram processos de responsabilidade civil contra o município. Além do custo financeiro, o dano à imagem pública é difícil de reverter.',
      stat: 'R$ bilhões',
      statLabel: 'em processos/ano no Brasil',
    },
  ];
}
