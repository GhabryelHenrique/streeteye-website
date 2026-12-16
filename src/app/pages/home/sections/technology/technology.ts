import { Component, ChangeDetectionStrategy } from '@angular/core';

interface Differentiator {
  icon: string;
  badge: string;
  title: string;
  description: string;
}

interface DetectionItem {
  category: string;
  examples: string;
  /** Fase do roadmap de detecção definido no documento técnico. */
  phase: 'Em operação' | 'Fase 2' | 'Fase 3';
}

@Component({
  selector: 'app-technology',
  templateUrl: './technology.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './technology.scss',
})
export class TechnologyComponent {
  readonly differentiators: Differentiator[] = [
    {
      icon: '🎥',
      badge: '0 VÍDEOS NA NUVEM',
      title: 'Edge AI, não cloud',
      description:
        'O processamento pesado ocorre no ônibus. A IA decide no dispositivo e descarta imagens de pedestres e placas localmente — largura de banda e custos de nuvem caem drasticamente.',
    },
    {
      icon: '🛡️',
      badge: 'LGPD NATIVO',
      title: 'Privacidade por arquitetura',
      description:
        'Imagens comuns são descartadas na memória volátil após a inferência. Nenhuma foto de cidadão é transmitida. A conformidade é uma propriedade arquitetural, não uma camada adicional.',
    },
    {
      icon: '🚌',
      badge: 'FROTA COMO PLATAFORMA',
      title: 'Cobertura diária sem custo extra',
      description:
        'Os ônibus já circulam pela cidade. StreetEye usa essa infraestrutura existente para cobrir as vias todos os dias, sem veículo de pesquisa dedicado ou equipe em campo.',
    },
    {
      icon: '📊',
      badge: 'DATA AS A SERVICE',
      title: 'Assinatura de dados, não software',
      description:
        'O município assina um inventário vivo da malha viária, atualizado semanalmente. Não é uma licença de software para preencher manualmente — é inteligência georreferenciada entregue.',
    },
  ];

  /**
   * O modelo em operação tem duas classes: buraco e dano de pavimento (trincas).
   * As demais categorias são o roadmap de detecção do documento técnico e só
   * entram quando houver base anotada para elas — hoje não há fonte pública que
   * anote sinalização, e misturar diluiria as duas classes que a prefeitura
   * realmente usa para abrir ordem de serviço.
   */
  readonly detectionItems: DetectionItem[] = [
    {
      category: 'Pavimento',
      examples: 'Buracos e trincas (longitudinais, transversais e couro de jacaré)',
      phase: 'Em operação',
    },
    {
      category: 'Sinalização horizontal',
      examples: 'Faixas de pedestres e marcações desgastadas',
      phase: 'Fase 2',
    },
    {
      category: 'Sinalização vertical',
      examples: 'Placas apagadas, tombadas, obstruídas por vegetação',
      phase: 'Fase 2',
    },
    {
      category: 'Elementos de tráfego',
      examples: 'Semáforos inoperantes, obstáculos e bocas de lobo obstruídas',
      phase: 'Fase 3',
    },
  ];
}
