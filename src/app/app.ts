import { Component, OnInit, inject } from '@angular/core';
import { ProductService } from './core/services/product.service';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {

  productService = inject(ProductService);

  strapiUrl = environment.strapiUrl;

  ngOnInit(): void {
    this.productService.getProducts();
  }

  getImageUrl(url: string | undefined | null): string {
    if (!url) return '';

    // Cloudinary u otro proveedor externo
    if (/^https?:\/\//i.test(url)) {
      return url;
    }

    // Archivos almacenados localmente en Strapi
    return `${environment.strapiUrl}${url}`;
  }
}
