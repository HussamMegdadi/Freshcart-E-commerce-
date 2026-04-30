import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoriesService } from '../../core/services/categories.service';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './categories.component.html'
})
export class CategoriesComponent implements OnInit {
  categoriesService = inject(CategoriesService);
  categories: any[] = [];
  filteredCategories: any[] = [];
  isLoading = true;
  searchTerm = '';

  ngOnInit() {
    this.categoriesService.getCategories().subscribe((res: any) => {
      this.categories = res.data;
      this.filteredCategories = res.data;
      this.isLoading = false;
    });
  }

  onSearch() {
    this.filteredCategories = this.categories.filter(c =>
      c.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
}
