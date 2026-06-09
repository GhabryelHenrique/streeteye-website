import { Component, ChangeDetectionStrategy } from '@angular/core';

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
})
export class PilotComponent {
  readonly steps: PilotStep[] = [
    {
      number: '1',
      title: 'Parceria tripartite',
      description:
        'Operadora de transporte + Secretaria Municipal (Obras/Mobilidade/Inovação) + StreetEye. Hardware instalado em comodato por 90 dias — sem custo de aquisição para validação.',
    },
    {
      number: '2',
      title: 'Eixos estruturais primeiro',
      description:
        'Instalação nos ônibus dos corredores principais — João Naves de Ávila e Rondon Pacheco — onde o volume de dados maximiza a precisão do modelo de IA.',
    },
    {
      number: '3',
      title: 'Caso de economia',
      description:
        'Medimos juntos a redução no tempo médio de resposta a buracos e a economia orçamentária gerada, criando a base para a proposta comercial definitiva.',
    },
  ];
}
