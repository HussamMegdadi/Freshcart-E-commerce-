import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { OrdersService } from '../../core/services/orders.service';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent implements OnInit {
  fb = inject(FormBuilder);
  route = inject(ActivatedRoute);
  router = inject(Router);
  ordersService = inject(OrdersService);
  cartService = inject(CartService);
  isLoading = false;
  cartId = '';
  checkoutSteps = [
    { num: 1, label: 'Shipping' },
    { num: 2, label: 'Payment' },
  ];

  form = this.fb.group({
    details: ['', Validators.required],
    phone: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
    city: ['', Validators.required]
  });

  ngOnInit() {
    this.cartId = this.route.snapshot.params['cartId'];
  }

  cashOrder() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.isLoading = true;
    this.ordersService.cashOrder(this.cartId, this.form.value).subscribe({
      next: () => {
        this.cartService.cartCount.set(0);
        this.router.navigate(['/orders']);
      },
      error: () => this.isLoading = false
    });
  }

  onlineOrder() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.isLoading = true;
    this.ordersService.onlineOrder(this.cartId, this.form.value).subscribe({
      next: (res: any) => { window.location.href = res.session.url; },
      error: () => this.isLoading = false
    });
  }
}
