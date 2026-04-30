import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private baseUrl = 'https://ecommerce.routemisr.com/api/v1';

  constructor(private http: HttpClient) {}

  getAllProducts(page = 1) {
    return this.http.get(`${this.baseUrl}/products?page=${page}`);
  }

  getProduct(id: string) {
    return this.http.get(`${this.baseUrl}/products/${id}`);
  }
}
