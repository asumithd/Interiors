import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BUSINESS } from '../../config/business.config';
import { Icon } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [Icon, RevealDirective],
  templateUrl: './about.html',
  styleUrl: './about.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly business = BUSINESS;
  protected readonly aboutPoints = [
    'Thoughtful, personalised design approach',
    'Quality materials from trusted brands',
    'On-time execution with clear communication',
  ];
}
