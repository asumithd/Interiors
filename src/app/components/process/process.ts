import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BUSINESS } from '../../config/business.config';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-process',
  imports: [RevealDirective],
  templateUrl: './process.html',
  styleUrl: './process.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Process {
  protected readonly business = BUSINESS;
}
