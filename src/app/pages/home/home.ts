import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NavbarComponent } from '../../shared/components/navbar/navbar';
import { FooterComponent } from '../../shared/components/footer/footer';
import { HeroComponent } from './sections/hero/hero';
import { ProblemComponent } from './sections/problem/problem';
import { SolutionComponent } from './sections/solution/solution';
import { TechnologyComponent } from './sections/technology/technology';
import { FinancialsComponent } from './sections/financials/financials';
import { BusinessModelComponent } from './sections/business-model/business-model';
import { UberlandiaMapComponent } from './sections/uberlandia-map/uberlandia-map';
import { PilotComponent } from './sections/pilot/pilot';
import { RoadmapComponent } from './sections/roadmap/roadmap';
import { ContactComponent } from './sections/contact/contact';

@Component({
  selector: 'app-home',
  imports: [
    NavbarComponent,
    FooterComponent,
    HeroComponent,
    ProblemComponent,
    SolutionComponent,
    TechnologyComponent,
    FinancialsComponent,
    BusinessModelComponent,
    UberlandiaMapComponent,
    PilotComponent,
    RoadmapComponent,
    ContactComponent,
  ],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.scss',
})
export class HomeComponent {}
