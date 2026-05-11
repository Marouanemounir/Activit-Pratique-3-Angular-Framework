import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.component.html'
})
export class ProductsComponent implements OnInit {
  private productService = inject(ProductService);

  products = signal<Product[]>([]);
  keyword = signal<string>('');
  errorMessage = signal<string>('');

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().pipe(
      catchError(err => {
        this.errorMessage.set('Erreur lors du chargement des produits.');
        return of([]);
      })
    ).subscribe({
      next: (data) => this.products.set(data)
    });
  }

  search(): void {
    this.productService.searchProducts(this.keyword()).pipe(
      catchError(err => {
        this.errorMessage.set('Erreur lors de la recherche.');
        return of([]);
      })
    ).subscribe({
      next: (data) => this.products.set(data)
    });
  }

  toggleCheck(product: Product): void {
    this.productService.checkProduct(product).pipe(
      catchError(err => {
        this.errorMessage.set(`Erreur lors de la mise à jour de ${product.name}.`);
        return of(null);
      })
    ).subscribe({
      next: (updatedProduct) => {
        if (updatedProduct) {
          this.products.update(prods => 
            prods.map(p => p.id === updatedProduct.id ? updatedProduct : p)
          );
        }
      }
    });
  }

  delete(product: Product): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer "${product.name}" ?`)) {
      this.productService.deleteProduct(product).pipe(
        catchError(err => {
          this.errorMessage.set('Erreur lors de la suppression.');
          return of(null);
        })
      ).subscribe({
        next: (res) => {
          if (res !== null) {
            this.products.update(prods => prods.filter(p => p.id !== product.id));
          }
        }
      });
    }
  }
}
