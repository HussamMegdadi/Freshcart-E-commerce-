import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BrandsService } from '../../core/services/brands.service';

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './brands.component.html'
})
export class BrandsComponent implements OnInit {
  brandsService = inject(BrandsService);
  brands: any[] = [];
  filteredBrands: any[] = [];
  isLoading = true;
  searchTerm = '';

  ngOnInit() {
    this.brandsService.getBrands().subscribe((res: any) => {
      this.brands = res.data;
      this.filteredBrands = res.data;
      this.isLoading = false;
    });
  }

  onSearch() {
    this.filteredBrands = this.brands.filter(b =>
      b.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
}
