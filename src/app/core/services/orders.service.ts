import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class OrdersService {
  private baseUrl = 'https://ecommerce.routemisr.com/api/v1';

  constructor(private http: HttpClient, private authService: AuthService) {}

  cashOrder(cartId: string, shippingAddress: any) {
    return this.http.post(`${this.baseUrl}/orders/${cartId}`, { shippingAddress });
  }

  onlineOrder(cartId: string, shippingAddress: any) {
    return this.http.post(
      `${this.baseUrl}/orders/checkout-session/${cartId}?url=${window.location.origin}`,
      { shippingAddress }
    );
  }

  getUserOrders() {
    const userId = this.authService.userData()?.id;
    return this.http.get(`${this.baseUrl}/orders/user/${userId}`);
  }
}
