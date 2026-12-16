import { Component, ChangeDetectionStrategy } from '@angular/core';

import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-business-model',
  templateUrl: './business-model.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './business-model.scss',
  imports: [Icon],
})
export class BusinessModelComponent {}
