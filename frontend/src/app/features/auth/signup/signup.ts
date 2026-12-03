import { Component, ViewEncapsulation, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService, tunisianPhoneValidator } from '@core';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
  encapsulation: ViewEncapsulation.None,
})
export class SignupPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  showPassword = false;
  readonly submitting = signal(false);
  readonly form = new FormGroup({
    fullName: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    phoneNumber: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, tunisianPhoneValidator()],
    }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(6)] }),
  });

  get error(): string | null {
    return this.auth.error();
  }

  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    try {
      const { fullName, email, phoneNumber, password } = this.form.getRawValue();
      await this.auth.signup(fullName.trim(), email.trim(), phoneNumber.trim(), password);
      await this.router.navigateByUrl('/menu');
    } catch {
      /* message is stored on AuthService */
    } finally {
      this.submitting.set(false);
    }
  }
}
