import { Component, ChangeDetectionStrategy } from '@angular/core';

import { Icon, IconName } from '../../../../shared/components/icon/icon';

interface Step {
  number: string;
  icon: IconName;
  title: string;
  description: string;
  detail: string;
}

@Component({
  selector: 'app-solution',
  templateUrl: './solution.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './solution.scss',
  imports: [Icon],
})
export class SolutionComponent {
  /** Contrato de evento v1.0 do agente embarcado (streeteye-edge, models/event.py). */
  readonly eventExample = `{
  "schema_version": "1.0",
  "device_id": "se-uberlandia-0042",
  "route_id": "T131",
  "ts": "2026-08-14T13:42:08Z",
  "location": { "lat": -18.9188, "lon": -48.2768, "speed_kmh": 32 },
  "detection": {
    "class": "pothole",
    "confidence": 0.91,
    "severity": "high",
    "measures": { "imu_peak_g": 1.8 }
  },
  "evidence": { "thumb_anon": "<foto do defeito, rostos e placas borrados>" }
}`;

  readonly steps: Step[] = [
    {
      number: '01',
      icon: 'bus',
      title: 'O ônibus vira sensor',
      description: 'Dispositivo compacto fixado no para-brisa',
      detail:
        'Câmera, GPS e acelerômetro. Não exige ação do motorista e não interfere na operação. Não é preciso equipar a frota inteira: poucos dispositivos em rodízio entre as linhas cobrem a malha toda semana.',
    },
    {
      number: '02',
      icon: 'cpu',
      title: 'A IA decide na borda',
      description: 'Um quadro a cada ~4 m percorridos',
      detail:
        'Um modelo de detecção (YOLO) analisa a via no próprio dispositivo e identifica buracos e trincas. O acelerômetro confirma a gravidade. Com o ônibus parado no ponto, nada é processado. Imagens comuns são descartadas na memória.',
    },
    {
      number: '03',
      icon: 'radio',
      title: 'Só o alerta viaja',
      description: '~1 KB por evento, em lote, via 4G',
      detail:
        'Tipo de defeito, gravidade e coordenadas — como um SMS, não um vídeo. Quando útil, segue uma foto pequena do defeito com rostos e placas borrados ainda no aparelho.',
    },
    {
      number: '04',
      icon: 'clipboard-list',
      title: 'A prefeitura recebe a O.S.',
      description: 'Nota de condição por trecho e prioridade',
      detail:
        'Várias passagens confirmando o mesmo ponto elevam a confiança. Cada trecho recebe uma nota de 1 a 5, e a ordem de serviço sai priorizada por gravidade × fluxo, integrada ao sistema de obras via API.',
    },
    {
      number: '05',
      icon: 'search-check',
      title: 'O reparo é conferido',
      description: 'Verificação nas passagens seguintes',
      detail:
        'Depois do conserto, o ônibus volta a olhar o mesmo ponto. O município passa a saber se o reparo pago foi feito e quanto tempo durou, sem mandar fiscal a campo.',
    },
  ];
}
