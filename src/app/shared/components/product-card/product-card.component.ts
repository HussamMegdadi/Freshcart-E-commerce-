import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { WishlistService } from '../../../core/services/wishlist.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-card.component.html'
})
export class ProductCardComponent {
  @Input() product: any;
  cartService = inject(CartService);
  wishlistService = inject(WishlistService);
  addingToCart = false;

  isWishlisted(): boolean {
    return this.wishlistService.wishlistIds().includes(this.product._id);
  }

  toggleWishlist() {
    if (this.isWishlisted()) {
      this.wishlistService.removeFromWishlist(this.product._id).subscribe();
    } else {
      this.wishlistService.addToWishlist(this.product._id).subscribe();
    }
  }

  addToCart() {
    this.addingToCart = true;
    this.cartService.addToCart(this.product._id).subscribe({
      next: () => this.addingToCart = false,
      error: () => this.addingToCart = false
    });
  }
}
