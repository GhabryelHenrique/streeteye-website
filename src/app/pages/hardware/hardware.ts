import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../shared/components/navbar/navbar';
import { FooterComponent } from '../../shared/components/footer/footer';

@Component({
  selector: 'app-hardware-page',
  imports: [RouterLink, NavbarComponent, FooterComponent],
  templateUrl: './hardware.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './hardware.scss',
})
export class HardwarePage {}
