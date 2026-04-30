import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.component.html'
})
export class CartComponent implements OnInit {
  cartService = inject(CartService);
  cartData: any = null;
  isLoading = true;

  ngOnInit() {
    this.cartService.getCart().subscribe({
      next: (res: any) => { this.cartData = res.data; this.isLoading = false; },
      error: () => { this.isLoading = false; }
    });
  }

  updateQty(productId: string, count: number) {
    if (count < 1) return;
    this.cartService.updateQuantity(productId, count).subscribe((res: any) => {
      this.cartData = res.data;
    });
  }

  removeItem(productId: string) {
    this.cartService.removeItem(productId).subscribe((res: any) => {
      this.cartData = res.data;
    });
  }

  clearCart() {
    this.cartService.clearCart().subscribe(() => {
      this.cartData = null;
      this.cartService.cartCount.set(0);
    });
  }
}
