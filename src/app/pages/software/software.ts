import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../shared/components/navbar/navbar';
import { FooterComponent } from '../../shared/components/footer/footer';

@Component({
  selector: 'app-software-page',
  imports: [RouterLink, NavbarComponent, FooterComponent],
  templateUrl: './software.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './software.scss',
})
export class SoftwarePage {}
