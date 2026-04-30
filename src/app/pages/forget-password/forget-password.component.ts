import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-forget-password',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './forget-password.component.html'
})
export class ForgetPasswordComponent {
  fb = inject(FormBuilder);
  authService = inject(AuthService);
  router = inject(Router);
  step = 1;
  isLoading = false;
  apiError = '';

  emailForm = this.fb.group({ email: ['', [Validators.required, Validators.email]] });
  codeForm = this.fb.group({ code: ['', Validators.required] });
  passwordForm = this.fb.group({
    email: [''],
    newPassword: ['', [Validators.required, Validators.minLength(6)]]
  });

  sendEmail() {
    if (this.emailForm.invalid) { this.emailForm.markAllAsTouched(); return; }
    this.isLoading = true;
    this.apiError = '';
    this.authService.forgotPassword(this.emailForm.value.email!).subscribe({
      next: () => { this.step = 2; this.isLoading = false; },
      error: (err) => { this.apiError = err.error.message; this.isLoading = false; }
    });
  }

  verifyCode() {
    if (this.codeForm.invalid) { this.codeForm.markAllAsTouched(); return; }
    this.isLoading = true;
    this.apiError = '';
    this.authService.verifyCode(this.codeForm.value.code!).subscribe({
      next: () => { this.step = 3; this.isLoading = false; },
      error: (err) => { this.apiError = err.error.message; this.isLoading = false; }
    });
  }

  resetPassword() {
    if (this.passwordForm.invalid) { this.passwordForm.markAllAsTouched(); return; }
    this.isLoading = true;
    this.apiError = '';
    this.passwordForm.patchValue({ email: this.emailForm.value.email });
    this.authService.resetPassword(this.passwordForm.value).subscribe({
      next: (res: any) => {
        localStorage.setItem('token', res.token);
        this.authService.loadUser();
        this.router.navigate(['/home']);
      },
      error: (err) => { this.apiError = err.error.message; this.isLoading = false; }
    });
  }
}
