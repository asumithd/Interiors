import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
} from '@angular/forms';
import { BUSINESS, whatsappLink } from '../../config/business.config';
import { Icon } from '../../shared/icon';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, Icon, RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  private readonly fb = inject(FormBuilder);

  protected readonly business = BUSINESS;
  protected readonly waLink = whatsappLink();

  protected readonly submitting = signal(false);
  protected readonly submitted = signal(false);

  /** Reactive form — structured for direct POST to a backend API later. */
  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    phone: [
      '',
      [
        Validators.required,
        Validators.pattern(/^(?:\+91[-\s]?)?[6-9]\d{4}[-\s]?\d{5}$/),
      ],
    ],
    email: ['', [Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected isInvalid(controlName: string): boolean {
    const control: AbstractControl | undefined = this.form.get(controlName) ?? undefined;
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);

    // ────────────────────────────────────────────────────────────
    // BACKEND INTEGRATION POINT
    // Replace this simulated delay with a real API call, e.g.:
    //
    //   this.http.post('/api/enquiries', this.form.getRawValue())
    //     .subscribe({ next: () => ..., error: () => ... });
    //
    // Payload shape (JSON):
    //   { name, phone, email, message }
    // ────────────────────────────────────────────────────────────
    setTimeout(() => {
      console.info('Enquiry payload ready for API:', this.form.getRawValue());
      this.submitting.set(false);
      this.submitted.set(true);
    }, 900);
  }

  /** Prefills WhatsApp with whatever the visitor typed. */
  protected waLinkWithForm(): string {
    const v = this.form.getRawValue();
    const text =
      `Hello V4U Interiors! I'm ${v.name}. ` +
      `I just submitted an enquiry on your website regarding: ${v.message}`;
    return whatsappLink(text);
  }
}
