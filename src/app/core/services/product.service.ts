import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../../environments/environment';
import { Product, StrapiResponse } from '../models/product.interface';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private http = inject(HttpClient);

  products = signal<Product[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  getProducts(): void {
    this.loading.set(true);
    this.error.set(null);

    const url = `${environment.apiUrl}/products?populate=*`;

    this.http.get<StrapiResponse<Product>>(url).subscribe({
      next: (response) => {
        this.products.set(response.data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error al obtener productos:', err);
        this.error.set('No se pudieron cargar los productos.');
        this.loading.set(false);
      }
    });
  }
}
