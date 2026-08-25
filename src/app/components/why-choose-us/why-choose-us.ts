import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BUSINESS } from '../../config/business.config';
import { Icon } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-why-choose-us',
  imports: [Icon, RevealDirective],
  templateUrl: './why-choose-us.html',
  styleUrl: './why-choose-us.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhyChooseUs {
  protected readonly business = BUSINESS;
}
