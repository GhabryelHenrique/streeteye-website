import { Component, ChangeDetectionStrategy } from '@angular/core';

import { Icon } from '../../../../shared/components/icon/icon';

interface PilotStep {
  number: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-pilot',
  templateUrl: './pilot.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './pilot.scss',
  imports: [Icon],
})
export class PilotComponent {
  /**
   * O comodato gratuito da v1.0 deu lugar ao CPSI: o teste é remunerado e, se
   * aprovado, a contratação segue sem nova licitação (LC 182/2021, arts. 14–15).
   */
  readonly steps: PilotStep[] = [
    {
      number: '1',
      title: 'Teste contratado (CPSI)',
      description:
        'O Contrato Público para Solução Inovadora, do Marco Legal das Startups, permite um teste de até 12 meses. Aprovado o teste, o município contrata o fornecimento sem nova licitação.',
    },
    {
      number: '2',
      title: 'Parceria com a operadora',
      description:
        'Cerca de 40 dispositivos em rodízio entre as linhas cobrem a malha de ônibus toda semana. Os corredores — João Naves de Ávila, Rondon Pacheco — são vistos todos os dias.',
    },
    {
      number: '3',
      title: 'Caso de fiscalização',
      description:
        'Medimos juntos o tempo entre o defeito surgir e entrar na fila de reparo, e quantos reparos não duraram. É a base objetiva para o contrato definitivo.',
    },
  ];
}
