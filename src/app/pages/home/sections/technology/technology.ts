import { Component, ChangeDetectionStrategy } from '@angular/core';

import { Icon, IconName } from '../../../../shared/components/icon/icon';

interface Differentiator {
  icon: IconName;
  badge: string;
  title: string;
  description: string;
}

interface DetectionItem {
  category: string;
  examples: string;
  /** Fase do roadmap de detecção definido no documento técnico (v1.1). */
  phase: 'Piloto' | 'Fase 2' | 'Visão de futuro';
}

@Component({
  selector: 'app-technology',
  templateUrl: './technology.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './technology.scss',
  imports: [Icon],
})
export class TechnologyComponent {
  /**
   * O que diferencia: frequência e fiscalização. "Edge = LGPD" continua aqui,
   * mas como requisito atendido — concorrentes europeus operam sob o GDPR
   * enviando imagem anonimizada para a nuvem, então não é exclusividade.
   */
  readonly differentiators: Differentiator[] = [
    {
      icon: 'calendar',
      badge: '52 ATUALIZAÇÕES/ANO',
      title: 'Frequência semanal',
      description:
        'Plataformas de referência entregam um ou dois levantamentos por ano. A StreetEye passa nas mesmas vias toda semana — e nos corredores, todo dia. O defeito aparece quando surge.',
    },
    {
      icon: 'search-check',
      badge: 'FISCALIZAÇÃO',
      title: 'Cada reparo conferido',
      description:
        'Cada ordem de serviço fechada é verificada nas passagens seguintes: o reparo pago foi feito? Durou quanto? Uma base objetiva para medir e glosar contratos de conservação.',
    },
    {
      icon: 'shield',
      badge: 'LGPD NATIVO',
      title: 'Privacidade por arquitetura',
      description:
        'A IA roda no ônibus e descarta as imagens comuns na memória. Quando uma foto do defeito acompanha o alerta, rostos e placas são borrados ainda no aparelho.',
    },
    {
      icon: 'layers',
      badge: 'DADO COMO SERVIÇO',
      title: 'Cobrança por km, não por software',
      description:
        'O município assina a condição da malha por km monitorado, com frequência garantida em contrato — não uma licença para preencher à mão. Hardware, manutenção e modelo incluídos.',
    },
  ];

  /**
   * O modelo tem duas classes: buraco e dano de pavimento (trincas). As demais
   * categorias só entram quando houver base anotada para elas — nenhuma fonte
   * pública anota sinalização, e misturar diluiria as duas classes que a
   * prefeitura usa para abrir ordem de serviço.
   */
  readonly detectionItems: DetectionItem[] = [
    {
      category: 'Pavimento',
      examples: 'Buracos e trincas (longitudinais, transversais e couro de jacaré)',
      phase: 'Piloto',
    },
    {
      category: 'Sinalização horizontal',
      examples: 'Faixas de pedestres e marcações desgastadas',
      phase: 'Fase 2',
    },
    {
      category: 'Sinalização vertical',
      examples: 'Placas danificadas, tombadas ou encobertas por vegetação',
      phase: 'Visão de futuro',
    },
    {
      category: 'Outros ativos urbanos',
      examples: 'Iluminação pública, bocas de lobo obstruídas, vegetação sobre a via',
      phase: 'Visão de futuro',
    },
  ];
}
