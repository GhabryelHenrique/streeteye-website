import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import {
  BadgeCheck,
  Bell,
  BrainCircuit,
  Bus,
  CalendarCheck,
  CalendarDays,
  Camera,
  ChartColumn,
  ClipboardCheck,
  ClipboardList,
  ClipboardX,
  Clock,
  Cpu,
  Droplets,
  Eye,
  Handshake,
  Landmark,
  Layers,
  Link,
  Lock,
  Mail,
  Map,
  Package,
  RadioTower,
  Route,
  Satellite,
  Scale,
  SearchCheck,
  Server,
  ShieldCheck,
  Smartphone,
  Thermometer,
  TrendingUp,
  TriangleAlert,
  Wrench,
  Zap,
} from 'lucide-static';

/**
 * Ícones SVG (Lucide, licença ISC) no lugar dos emojis.
 *
 * Emoji depende da fonte do sistema: o mesmo 🏛️ sai colorido no Windows,
 * outro desenho no iOS e um quadrado vazio em Linux sem fonte de emoji. O SVG
 * herda a cor (currentColor) e o tamanho (1em) do contêiner, então os estilos
 * de cada seção continuam controlando tudo com `color` e `font-size`.
 *
 * Só os ícones registrados aqui entram no bundle — o import nomeado do
 * lucide-static é tree-shakeable.
 */
const ICONS = {
  'badge-check': BadgeCheck,
  bell: Bell,
  brain: BrainCircuit,
  bus: Bus,
  'calendar-check': CalendarCheck,
  calendar: CalendarDays,
  camera: Camera,
  chart: ChartColumn,
  'clipboard-check': ClipboardCheck,
  'clipboard-list': ClipboardList,
  'clipboard-x': ClipboardX,
  clock: Clock,
  cpu: Cpu,
  droplets: Droplets,
  eye: Eye,
  handshake: Handshake,
  landmark: Landmark,
  layers: Layers,
  link: Link,
  lock: Lock,
  mail: Mail,
  map: Map,
  package: Package,
  radio: RadioTower,
  route: Route,
  satellite: Satellite,
  scale: Scale,
  'search-check': SearchCheck,
  server: Server,
  shield: ShieldCheck,
  smartphone: Smartphone,
  thermometer: Thermometer,
  'trending-up': TrendingUp,
  alert: TriangleAlert,
  wrench: Wrench,
  zap: Zap,
} as const;

export type IconName = keyof typeof ICONS;

@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Sem encapsulamento: o SVG entra via innerHTML e não recebe o atributo de
  // escopo do Angular, então o seletor precisa ser global (e por isso é
  // prefixado com a classe do host).
  encapsulation: ViewEncapsulation.None,
  template: '',
  host: {
    class: 'app-icon',
    'aria-hidden': 'true',
    '[innerHTML]': 'svg()',
  },
  styles: `
    .app-icon {
      display: inline-flex;
      width: 1em;
      height: 1em;
      flex-shrink: 0;
      line-height: 1;
      vertical-align: -0.125em;
    }
    .app-icon > svg {
      width: 100%;
      height: 100%;
    }
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  private readonly sanitizer = inject(DomSanitizer);

  // As strings vêm do pacote, não de entrada do usuário: confiar nelas é seguro.
  protected readonly svg = computed(() =>
    this.sanitizer.bypassSecurityTrustHtml(ICONS[this.name()]),
  );
}
