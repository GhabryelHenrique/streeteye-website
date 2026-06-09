import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { BusRoute } from '../models/bus-route.model';

@Service()
export class BusRoutesService {
  private readonly http = inject(HttpClient);

  getRoutes(): Observable<BusRoute[]> {
    return this.http.get<BusRoute[]>('/gtfs/routes.json');
  }
}
