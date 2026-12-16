import { Component, ChangeDetectionStrategy } from '@angular/core';

import { Icon, IconName } from '../../../../shared/components/icon/icon';

interface Problem {
  icon: IconName;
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
  imports: [Icon],
})
export class ProblemComponent {
  readonly problems: Problem[] = [
    {
      icon: 'clock',
      title: 'Manutenção reativa',
      description:
        'O município descobre um problema nas vias por reclamação, vistoria manual ou acidente — todos lentos e tardios. Em avenidas como a João Naves de Ávila, um buraco pode ficar dias sem ação.',
      stat: 'Dias',
      statLabel: 'entre surgimento e reparo',
    },
    {
      icon: 'trending-up',
      title: 'Custo crescente',
      description:
        'Selar uma fissura cedo é barato. Refazer a base do pavimento depois que ela cede custa até 4× mais. A identificação tardia transforma pequenos defeitos em obras caras e emergenciais.',
      stat: '4×',
      statLabel: 'custo de correção tardia',
    },
    {
      icon: 'clipboard-x',
      title: 'Reparo sem conferência',
      description:
        'A conservação viária é paga por medição, e conferir em campo se cada reparo foi feito — e quanto tempo durou — é caro e feito por amostragem. O município paga sem saber, rua a rua, o que recebeu.',
      stat: 'Amostral',
      statLabel: 'fiscalização de contratos de conservação',
    },
  ];
}
