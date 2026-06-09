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
      title: 'Fase 1 — PoC',
      milestone: 'Piloto ativo',
      items: [
        'Acordo tripartite e instalação do lote piloto',
        'Pipeline para buracos + sinalização',
        'Dashboard básico para o município',
        'Baseline de tempo de resposta a ocorrências',
      ],
    },
    {
      period: '3–9 meses',
      title: 'Fase 2 — Produto',
      milestone: '1º contrato B2G',
      items: [
        'Fusão estável, scoring e API',
        'Geração de ordens de serviço automáticas',
        'Integração com ERP municipal',
        'Lançamento do módulo B2B com concessionária',
      ],
    },
    {
      period: '9–18 meses',
      title: 'Fase 3 — Expansão',
      milestone: 'Triângulo Mineiro',
      items: [
        'Novos modelos de IA (iluminação, vegetação)',
        'Expansão para cidades vizinhas',
        'Cobertura ampliada da frota completa',
        'Plataforma multi-municipal',
      ],
    },
  ];
}
