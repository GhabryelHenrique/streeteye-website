import { Component, ChangeDetectionStrategy } from '@angular/core';

interface Step {
  number: string;
  icon: string;
  title: string;
  description: string;
  detail: string;
}

@Component({
  selector: 'app-solution',
  templateUrl: './solution.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './solution.scss',
})
export class SolutionComponent {
  readonly eventExample = `{
  "device_id": "BUS-0421-EDGE",
  "type": "POTHOLE",
  "severity": 0.86,
  "confidence": 0.94,
  "geo": { "lat": -18.9182, "lng": -48.2766 },
  "road_ref": "AV_JOAO_NAVES",
  "imu_peak_g": 1.42,
  "speed_kmh": 34
}`;

  readonly steps: Step[] = [
    {
      number: '01',
      icon: '🚌',
      title: 'Ônibus vira sensor',
      description: 'Dispositivo compacto fixado no para-brisa',
      detail:
        'Câmera HD, acelerômetro de 6 eixos e GPS com precisão de 2,5 m. Não exige ação do motorista e não interfere na operação.',
    },
    {
      number: '02',
      icon: '🧠',
      title: 'IA processa na borda',
      description: 'Edge AI — sem vídeo saindo do veículo',
      detail:
        'Rede neural convolucional analisa o fluxo de vídeo localmente e decide no próprio dispositivo. Rostos são borrados e as imagens comuns descartadas na memória volátil, sem nunca sair do veículo. Conformidade LGPD por arquitetura.',
    },
    {
      number: '03',
      icon: '📡',
      title: 'Apenas o alerta viaja',
      description: '~1 KB por evento via 4G/5G',
      detail:
        'Tipo de falha, severidade e coordenadas. Sem vídeo — como um SMS, não um streaming. Custo de conectividade drasticamente reduzido.',
    },
    {
      number: '04',
      icon: '📋',
      title: 'OS automática na Prefeitura',
      description: 'Integração direta ao sistema de obras',
      detail:
        'Múltiplos ônibus confirmando o mesmo ponto elevam a confiança. O sistema gera uma ordem de serviço priorizada por severidade × fluxo de passageiros e integra ao ERP municipal via API REST.',
    },
  ];
}
