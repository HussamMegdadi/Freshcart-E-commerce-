import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { WishlistService } from '../../core/services/wishlist.service';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './wishlist.component.html'
})
export class WishlistComponent implements OnInit {
  wishlistService = inject(WishlistService);
  cartService = inject(CartService);
  products: any[] = [];
  isLoading = true;
  addingToCart: string[] = [];

  ngOnInit() {
    this.wishlistService.getWishlist().subscribe((res: any) => {
      this.products = res.data;
      this.isLoading = false;
    });
  }

  removeFromWishlist(productId: string) {
    this.wishlistService.removeFromWishlist(productId).subscribe(() => {
      this.products = this.products.filter(p => p._id !== productId);
    });
  }

  addToCart(productId: string) {
    this.addingToCart.push(productId);
    this.cartService.addToCart(productId).subscribe({
      next: () => this.addingToCart = this.addingToCart.filter(id => id !== productId),
      error: () => this.addingToCart = this.addingToCart.filter(id => id !== productId)
    });
  }

  isAdding(productId: string) {
    return this.addingToCart.includes(productId);
  }
}
