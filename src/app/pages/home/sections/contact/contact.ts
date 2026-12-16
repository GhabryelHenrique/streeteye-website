import { Component, ChangeDetectionStrategy } from '@angular/core';

import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './contact.scss',
  imports: [Icon],
})
export class ContactComponent {}
