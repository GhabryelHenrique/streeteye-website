import {
  Component,
  AfterViewInit,
  OnDestroy,
  signal,
  inject,
  ElementRef,
  viewChild,
  ChangeDetectionStrategy
} from '@angular/core';
import * as L from 'leaflet';
import { Subscription } from 'rxjs';
import { BusRoutesService } from '../../../../core/services/bus-routes.service';
import { BusRoute } from '../../../../core/models/bus-route.model';

interface Terminal {
  position: [number, number];
  name: string;
  address: string;
}

const TERMINALS: Terminal[] = [
  { position: [-18.91422081, -48.27573395], name: 'Terminal Central',      address: 'Av. João Pessoa 127, Centro' },
  { position: [-18.88520432, -48.2540741 ], name: 'Terminal Umuarama',     address: 'Região Norte' },
  { position: [-18.93759727, -48.2301178 ], name: 'Terminal Santa Luzia',  address: 'Setor Leste' },
  { position: [-18.90986633, -48.31794357], name: 'Terminal Dona Zulmira', address: 'Setor Oeste' },
  { position: [-18.92872810, -48.32157516], name: 'Terminal Planalto',     address: 'Av. Imbaúbas 1980' },
  { position: [-18.87836266, -48.29970551], name: 'Terminal Industrial',   address: 'Setor Industrial' },
  { position: [-18.92190552, -48.20550919], name: 'Terminal Novo Mundo',   address: 'Av. Segismundo Pereira 5755' },
  { position: [-18.95244026, -48.32826614], name: 'Terminal Canaã',        address: 'Av. Judéia 500, Panorama' },
];

@Component({
  selector: 'app-uberlandia-map',
  imports: [],
  templateUrl: './uberlandia-map.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './uberlandia-map.scss',
})
export class UberlandiaMapComponent implements AfterViewInit, OnDestroy {
  private readonly mapService = inject(BusRoutesService);
  private readonly mapContainer = viewChild.required<ElementRef<HTMLDivElement>>('mapContainer');

  readonly routes  = signal<BusRoute[]>([]);
  readonly loading = signal(true);
  readonly error   = signal(false);

  private map?: L.Map;
  private polylines = new Map<number, L.Polyline>();
  private sub?: Subscription;

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.initMap();
      this.map?.invalidateSize();
      this.loadRoutes();
    }, 150);
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    this.map?.remove();
  }

  // ---------------------------------------------------------------------------
  // Map initialization
  // ---------------------------------------------------------------------------

  private initMap(): void {
    this.map = L.map(this.mapContainer().nativeElement, {
      center: [-18.9186, -48.2769],
      zoom: 12,
      zoomControl: true,
      preferCanvas: true,   // canvas renderer — muito mais rápido para 131 polylines
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> ' +
        '&copy; <a href="https://carto.com/attributions" target="_blank">CARTO</a>',
      maxZoom: 19,
    }).addTo(this.map);

    this.addTerminalMarkers();
  }

  private addTerminalMarkers(): void {
    for (const terminal of TERMINALS) {
      const html =
        `<div class="umap__terminal-pin">` +
          `<div class="umap__terminal-pin__dot">🚉</div>` +
          `<span class="umap__terminal-pin__label">${terminal.name.replace('Terminal ', '')}</span>` +
        `</div>`;

      const icon = L.divIcon({
        html,
        className: '',
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      });

      L.marker(terminal.position, { icon, zIndexOffset: 1000 })
        .addTo(this.map!)
        .bindPopup(
          `<div class="umap__popup">` +
            `<div class="umap__popup__icon">🚉</div>` +
            `<strong>${terminal.name}</strong>` +
            `<p>${terminal.address}</p>` +
          `</div>`,
          { maxWidth: 220, className: 'umap__leaflet-popup' },
        );
    }
  }

  // ---------------------------------------------------------------------------
  // Routes
  // ---------------------------------------------------------------------------

  private loadRoutes(): void {
    this.sub = this.mapService.getRoutes().subscribe({
      next: (routes) => {
        this.routes.set(routes);
        this.loading.set(false);
        this.renderPolylines(routes);
      },
      error: () => {
        this.loading.set(false);
        this.error.set(true);
      },
    });
  }

  private renderPolylines(routes: BusRoute[]): void {
    for (const route of routes) {
      const line = L.polyline(route.coordinates as [number, number][], {
        color:   route.color,
        weight:  2.5,
        opacity: 0.75,
      })
        .addTo(this.map!)
        .bindPopup(
          `<div class="umap__popup">` +
            `<strong>${route.name}</strong>` +
            `<p>${route.operator}</p>` +
          `</div>`,
          { className: 'umap__leaflet-popup' },
        );

      this.polylines.set(route.id, line);
    }
  }

  toggleRoute(route: BusRoute): void {
    const updated = this.routes().map((r) =>
      r.id === route.id ? { ...r, visible: !r.visible } : r,
    );
    this.routes.set(updated);

    const line = this.polylines.get(route.id);
    if (!line) return;

    const isVisible = updated.find((r) => r.id === route.id)!.visible;
    if (isVisible) line.addTo(this.map!);
    else line.remove();
  }

  flyToRoute(route: BusRoute): void {
    const line = this.polylines.get(route.id);
    if (line) this.map?.fitBounds(line.getBounds(), { padding: [48, 48] });
  }
}
