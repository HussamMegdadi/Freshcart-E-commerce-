import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../../core/services/products.service';
import { CartService } from '../../core/services/cart.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './product-details.component.html'
})
export class ProductDetailsComponent implements OnInit {
  route = inject(ActivatedRoute);
  productsService = inject(ProductsService);
  cartService = inject(CartService);
  wishlistService = inject(WishlistService);
  product: any = null;
  relatedProducts: any[] = [];
  isLoading = true;
  addingToCart = false;
  selectedImage = '';
  protected Math = Math;

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.isLoading = true;
      window.scrollTo(0, 0);
      this.productsService.getProduct(params['id']).subscribe((res: any) => {
        this.product = res.data;
        this.selectedImage = res.data.imageCover;
        this.isLoading = false;
        this.loadRelated(res.data.category._id);
      });
    });
  }

  loadRelated(categoryId: string) {
    this.productsService.getAllProducts().subscribe((res: any) => {
      this.relatedProducts = res.data
        .filter((p: any) => p.category._id === categoryId && p._id !== this.product._id)
        .slice(0, 4);
    });
  }

  isWishlisted() {
    return this.wishlistService.wishlistIds().includes(this.product?._id);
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
