import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductsService } from '../../core/services/products.service';
import { CategoriesService } from '../../core/services/categories.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductCardComponent],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  productsService = inject(ProductsService);
  categoriesService = inject(CategoriesService);
  products: any[] = [];
  categories: any[] = [];
  isLoading = true;
  features = [
    { icon: 'fa-solid fa-truck', title: 'Free Delivery', desc: 'On orders over 500 EGP' },
    { icon: 'fa-solid fa-rotate-left', title: 'Easy Returns', desc: '30 days return policy' },
    { icon: 'fa-solid fa-shield-halved', title: 'Secure Payment', desc: '100% secure checkout' },
    { icon: 'fa-solid fa-headset', title: '24/7 Support', desc: 'Dedicated support' },
  ];

  ngOnInit() {
    this.productsService.getAllProducts().subscribe((res: any) => {
      this.products = res.data.slice(0, 8);
      this.isLoading = false;
    });
    this.categoriesService.getCategories().subscribe((res: any) => {
      this.categories = res.data.slice(0, 6);
    });
  }
}
