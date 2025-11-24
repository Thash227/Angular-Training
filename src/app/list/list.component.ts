import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService } from '../product.service';
import { CounterComponent } from '../counter/counter.component';
import { CartService } from '../shopping-cart/cart.service';
import { Item } from '../shopping-cart/models/Item';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, CounterComponent],
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css'] // corrected property name
})
export class ListComponent {
  products: any[] = [];
  cartItems: Item[] = []; // Local list to store cart items
  showCart: boolean = false; // Toggle to show/hide cart

  constructor(
    private svc: ProductService,
    private router: Router,
    private route: ActivatedRoute,
    private cartService: CartService // Inject the CartService
  ) {}

  ngOnInit() {
    this.products = this.svc.getAllProducts();
  }

  goToProduct(id: number): void {
    console.log('Navigating to product details:', id);
    this.router.navigate(['./details', id], { relativeTo: this.route });
  }

  // Add to Cart function
  addToCart(product: any): void {
    console.log('Adding to cart:', product);
    const cartItem = new Item(
      product.id || product.productId, // handle whichever field your products use
      product.title || product.name, // map to Item.title
      product.price,
      1,
      product.imageurl
    );

    this.cartItems.push(cartItem); // Add item to local cart list
    console.log('Added to cart:', cartItem);
  }

  // Toggle cart visibility
  toggleCart(): void {
    this.showCart = !this.showCart;
  }

  deleteProduct(id: number) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.svc.deleteProduct(id); // Call the service method to remove it
      this.products = this.svc.getAllProducts(); // Refresh the local list
    }
  }

  placeOrder(): void {
    if (this.cartItems.length > 0) {
      console.log('Order placed successfully!', this.cartItems);
      alert('Your order has been placed successfully!');
      this.cartItems = []; // Clear the cart after placing the order
      this.showCart = false; // Optionally hide the cart
    } else {
      alert('Your cart is empty. Please add items to place an order.');
    }
  }
}
