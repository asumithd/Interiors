import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BUSINESS } from '../../config/business.config';
import { Icon } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-testimonials',
  imports: [Icon, RevealDirective],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Testimonials {
  protected readonly business = BUSINESS;
  protected readonly stars = [1, 2, 3, 4, 5];
}
