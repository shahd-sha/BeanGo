import { Component, ViewEncapsulation, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-signup',
  imports: [FormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: '../../../styles/signup.css',
  encapsulation: ViewEncapsulation.None,
})
export class SignupPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  fullName = '';
  email = '';
  phoneNumber = '';
  password = '';
  showPassword = false;
  readonly submitting = signal(false);

  get error(): string | null {
    return this.auth.error();
  }

  async submit(): Promise<void> {
    if (!this.fullName || !this.email || !this.phoneNumber || !this.password) {
      this.auth.error.set('Please fill all fields.');
      return;
    }
    if (this.password.length < 6) {
      this.auth.error.set('Password must be at least 6 characters.');
      return;
    }

    this.submitting.set(true);
    try {
      await this.auth.signup(this.fullName.trim(), this.email.trim(), this.phoneNumber.trim(), this.password);
      await this.router.navigateByUrl('/menu');
    } catch {
      /* message is stored on AuthService */
    } finally {
      this.submitting.set(false);
    }
  }
}
