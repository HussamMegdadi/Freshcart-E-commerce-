import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductsService } from '../../core/services/products.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent],
  templateUrl: './products.component.html'
})
export class ProductsComponent implements OnInit {
  productsService = inject(ProductsService);
  products: any[] = [];
  filteredProducts: any[] = [];
  isLoading = true;
  searchTerm = '';
  currentPage = 1;
  totalPages = 1;

  ngOnInit() { this.loadProducts(); }

  loadProducts() {
    this.isLoading = true;
    this.productsService.getAllProducts(this.currentPage).subscribe((res: any) => {
      this.products = res.data;
      this.filteredProducts = res.data;
      this.totalPages = res.metadata?.numberOfPages || 1;
      this.isLoading = false;
    });
  }

  onSearch() {
    this.filteredProducts = this.products.filter(p =>
      p.title.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  goToPage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.loadProducts();
    window.scrollTo(0, 0);
  }
}
