import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="bg-gray-100 border-t border-gray-200 mt-12">
      <div class="max-w-screen-xl mx-auto px-4 py-8">
        <div class="flex flex-col md:flex-row items-center justify-between gap-4">
          <span class="text-2xl font-bold text-green-600">Fresh<span class="text-gray-800">Cart</span></span>
          <p class="text-sm text-gray-500">© 2024 FreshCart. All rights reserved.</p>
          <div class="flex gap-4 text-gray-500">
            <a href="#" class="hover:text-green-600"><i class="fab fa-facebook"></i></a>
            <a href="#" class="hover:text-green-600"><i class="fab fa-twitter"></i></a>
            <a href="#" class="hover:text-green-600"><i class="fab fa-instagram"></i></a>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}
