import { Component, ChangeDetectionStrategy } from '@angular/core';

interface Phase {
  period: string;
  title: string;
  milestone: string;
  items: string[];
}

@Component({
  selector: 'app-roadmap',
  templateUrl: './roadmap.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './roadmap.scss',
})
export class RoadmapComponent {
  readonly phases: Phase[] = [
    {
      period: '0–3 meses',
      title: 'Fase 1 — Preparação',
      milestone: 'Modelo validado na cidade',
      items: [
        'Gravação e rotulagem de vias de Uberlândia',
        'Modelo treinado e validado por classe',
        'Painel com mapa e ordens de serviço',
        'CPSI estruturado com o município',
      ],
    },
    {
      period: '3–12 meses',
      title: 'Fase 2 — Piloto CPSI',
      milestone: 'Malha vista toda semana',
      items: [
        'Cerca de 40 dispositivos em rodízio entre as linhas',
        'Nota de condição por trecho',
        'Verificação de reparos',
        'Integração com o sistema de obras',
      ],
    },
    {
      period: '12–24 meses',
      title: 'Fase 3 — Escala',
      milestone: 'Triângulo Mineiro',
      items: [
        'Contrato de fornecimento sem nova licitação',
        'Frota de coleta: ruas de bairro',
        'Sinalização horizontal (faixas e travessias)',
        'Expansão para cidades vizinhas',
      ],
    },
  ];
}
