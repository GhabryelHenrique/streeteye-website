import { Routes } from '@angular/router';

/**
 * `title` e `data.description` alimentam a SeoTitleStrategy, que também
 * atualiza description/OG/canonical. Sem isso as três rotas serviam o mesmo
 * <title> genérico da home, inclusive para quem compartilha o link.
 */
export const routes: Routes = [
  {
    path: '',
    title: 'StreetEye AI — Manutenção Urbana Preditiva',
    data: {
      description:
        'StreetEye AI transforma ônibus públicos em sensores inteligentes que monitoram o estado das vias urbanas com Edge AI — sem vídeos na nuvem, com conformidade LGPD nativa.',
    },
    loadComponent: () => import('./pages/home/home').then((m) => m.HomeComponent),
  },
  {
    path: 'software',
    title: 'Software — Edge AI e telemetria | StreetEye AI',
    data: {
      description:
        'Como o StreetEye processa imagem na borda, gera eventos de ~1 KB e emite ordens de serviço automáticas para a secretaria de infraestrutura.',
    },
    loadComponent: () => import('./pages/software/software').then((m) => m.SoftwarePage),
  },
  {
    path: 'hardware',
    title: 'Hardware — dispositivo embarcado IoT | StreetEye AI',
    data: {
      description:
        'O kit embarcado do StreetEye: câmera, unidade de processamento com NPU, GPS e conectividade 4G/5G, projetado para a vibração e o calor da operação urbana.',
    },
    loadComponent: () => import('./pages/hardware/hardware').then((m) => m.HardwarePage),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
