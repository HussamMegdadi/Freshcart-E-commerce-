import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CartService {
  private baseUrl = 'https://ecommerce.routemisr.com/api/v1/cart';
  cartCount = signal<number>(0);
  cartId = signal<string>('');

  constructor(private http: HttpClient) {
    this.getCart().subscribe();
  }

  addToCart(productId: string) {
    return this.http.post(this.baseUrl, { productId }).pipe(
      tap((res: any) => this.cartCount.set(res.numOfCartItems))
    );
  }

  getCart() {
    return this.http.get(this.baseUrl).pipe(
      tap((res: any) => {
        this.cartCount.set(res.numOfCartItems);
        this.cartId.set(res.data._id);
      })
    );
  }

  updateQuantity(productId: string, count: number) {
    return this.http.put(`${this.baseUrl}/${productId}`, { count });
  }

  removeItem(productId: string) {
    return this.http.delete(`${this.baseUrl}/${productId}`).pipe(
      tap((res: any) => this.cartCount.set(res.numOfCartItems))
    );
  }

  clearCart() {
    return this.http.delete(this.baseUrl);
  }
}
