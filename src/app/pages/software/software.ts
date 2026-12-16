import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../shared/components/navbar/navbar';
import { FooterComponent } from '../../shared/components/footer/footer';
import { MetaBadge } from '../../shared/components/meta-badge/meta-badge';
import { MetaNote } from '../../shared/components/meta-note/meta-note';
import { Icon } from '../../shared/components/icon/icon';

@Component({
  selector: 'app-software-page',
  imports: [RouterLink, NavbarComponent, FooterComponent, MetaBadge, MetaNote, Icon],
  templateUrl: './software.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './software.scss',
})
export class SoftwarePage {}
