import { ChangeDetectionStrategy, Component } from '@angular/core';
import { whatsappLink } from '../../config/business.config';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-whatsapp-button',
  imports: [Icon],
  templateUrl: './whatsapp-button.html',
  styleUrl: './whatsapp-button.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhatsappButton {
  protected readonly waLink = whatsappLink();
}
