import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrdersService } from '../../core/services/orders.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.component.html'
})
export class OrdersComponent implements OnInit {
  ordersService = inject(OrdersService);
  orders: any[] = [];
  isLoading = true;

  ngOnInit() {
    this.ordersService.getUserOrders().subscribe({
      next: (res: any) => { this.orders = res; this.isLoading = false; },
      error: () => this.isLoading = false
    });
  }
}
