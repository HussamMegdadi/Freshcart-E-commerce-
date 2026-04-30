import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = 'https://ecommerce.routemisr.com/api/v1';
  userData = signal<any>(null);

  constructor(private http: HttpClient, private router: Router) {
    this.loadUser();
  }

  loadUser() {
    const token = localStorage.getItem('token');
    if (token) this.userData.set(jwtDecode(token));
  }

  register(data: any) {
    return this.http.post(`${this.baseUrl}/auth/signup`, data);
  }

  login(data: any) {
    return this.http.post(`${this.baseUrl}/auth/signin`, data);
  }

  forgotPassword(email: string) {
    return this.http.post(`${this.baseUrl}/auth/forgotPasswords`, { email });
  }

  verifyCode(code: string) {
    return this.http.post(`${this.baseUrl}/auth/verifyResetCode`, { resetCode: code });
  }

  resetPassword(data: any) {
    return this.http.put(`${this.baseUrl}/auth/resetPassword`, data);
  }

  logout() {
    localStorage.removeItem('token');
    this.userData.set(null);
    this.router.navigate(['/login']);
  }
}
