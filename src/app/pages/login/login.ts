import { Component, ViewEncapsulation, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: '../../../styles/login.css',
  encapsulation: ViewEncapsulation.None,
})
export class LoginPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  email = '';
  password = '';
  showPassword = false;
  readonly submitting = signal(false);

  get error(): string | null {
    return this.auth.error();
  }

  async submit(): Promise<void> {
    if (!this.email || !this.password) {
      this.auth.error.set('Please fill all fields.');
      return;
    }

    this.submitting.set(true);
    try {
      const role = await this.auth.login(this.email.trim(), this.password);
      await this.router.navigateByUrl(role === 'admin' ? '/admin/orders' : '/menu');
    } catch {
      /* message is stored on AuthService */
    } finally {
      this.submitting.set(false);
    }
  }
}
