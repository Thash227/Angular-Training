import { Injectable } from '@angular/core';
import { Item as CartItem } from './models/Item';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private storageKey = 'shoppingCart';

  constructor() {
    // Initialize sessionStorage with an empty array if not present
    if (!sessionStorage.getItem(this.storageKey)) {
      sessionStorage.setItem(this.storageKey, JSON.stringify([]));
    }
  }

  /** Add Product to Cart */
  addToCart(item: CartItem): void {
    const cart = this.getCartItems();

    // Check if product already exists in the cart
    const existing = cart.find(p => p.productId === item.productId);
    if (existing) {
      existing.quantity += 1;
    } else {
      item.quantity = 1;
      cart.push(item);
    }

    this.saveCart(cart);
  }

  /** Get All Cart Items */
  getCartItems(): CartItem[] {
    const data = sessionStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  /** Update Quantity */
  updateQuantity(productId: number, quantity: number): void {
    const cart = this.getCartItems();
    const item = cart.find(p => p.productId === productId);
    if (item) {
      item.quantity = quantity;
    }
    this.saveCart(cart);
  }

  /** Remove Product from Cart */
  removeFromCart(productId: number): void {
    const cart = this.getCartItems().filter(p => p.productId !== productId);
    this.saveCart(cart);
  }

  /** Clear Entire Cart */
  clearCart(): void {
    sessionStorage.setItem(this.storageKey, JSON.stringify([]));
  }

  /** Calculate Total Items */
  getTotalItems(): number {
    const cart = this.getCartItems();
    return cart.reduce((total, item) => total + item.quantity, 0);
  }

  /** Calculate Total Price */
  getTotalPrice(): number {
    const cart = this.getCartItems();
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  /** Helper to save cart to sessionStorage */
  private saveCart(cart: CartItem[]): void {
    sessionStorage.setItem(this.storageKey, JSON.stringify(cart));
  }
}
