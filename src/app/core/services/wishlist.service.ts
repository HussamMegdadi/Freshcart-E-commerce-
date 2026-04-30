import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private baseUrl = 'https://ecommerce.routemisr.com/api/v1/wishlist';
  wishlistIds = signal<string[]>([]);

  constructor(private http: HttpClient) {
    this.getWishlist().subscribe();
  }

  getWishlist() {
    return this.http.get(this.baseUrl).pipe(
      tap((res: any) => this.wishlistIds.set(res.data.map((p: any) => p._id)))
    );
  }

  addToWishlist(productId: string) {
    return this.http.post(this.baseUrl, { productId }).pipe(
      tap((res: any) => this.wishlistIds.set(res.data))
    );
  }

  removeFromWishlist(productId: string) {
    return this.http.delete(`${this.baseUrl}/${productId}`).pipe(
      tap((res: any) => this.wishlistIds.set(res.data))
    );
  }
}
