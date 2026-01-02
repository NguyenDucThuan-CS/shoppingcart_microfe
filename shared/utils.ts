// Type definitions for cart events
export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CartAddEvent extends CustomEvent {
  detail: {
    product: Product;
  };
}

export interface CartUpdatedEvent extends CustomEvent {
  detail: {
    count: number;
  };
}

// Event bus for cross-micro-frontend communication
export class EventBus {
  static dispatch(eventName: string, detail: any) {
    const event = new CustomEvent(eventName, { detail });
    window.dispatchEvent(event);
  }

  static on(eventName: string, callback: (event: CustomEvent) => void) {
    window.addEventListener(eventName, callback as EventListener);
  }

  static off(eventName: string, callback: (event: CustomEvent) => void) {
    window.removeEventListener(eventName, callback as EventListener);
  }
}

// Cart management utilities
export class CartManager {
  private static CART_KEY = 'cart';

  static getCart(): CartItem[] {
    const saved = localStorage.getItem(this.CART_KEY);
    return saved ? JSON.parse(saved) : [];
  }

  static saveCart(items: CartItem[]): void {
    localStorage.setItem(this.CART_KEY, JSON.stringify(items));
    this.notifyCartUpdate(items);
  }

  static addItem(product: Product): void {
    const cart = this.getCart();
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    this.saveCart(cart);
  }

  static removeItem(productId: number): void {
    const cart = this.getCart().filter(item => item.id !== productId);
    this.saveCart(cart);
  }

  static updateQuantity(productId: number, quantity: number): void {
    const cart = this.getCart();
    const item = cart.find(item => item.id === productId);
    
    if (item) {
      item.quantity = quantity;
      if (quantity <= 0) {
        this.removeItem(productId);
      } else {
        this.saveCart(cart);
      }
    }
  }

  static clearCart(): void {
    localStorage.removeItem(this.CART_KEY);
    this.notifyCartUpdate([]);
  }

  static getCartCount(): number {
    return this.getCart().reduce((sum, item) => sum + item.quantity, 0);
  }

  static getCartTotal(): number {
    return this.getCart().reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  private static notifyCartUpdate(items: CartItem[]): void {
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    EventBus.dispatch('cart:updated', { count });
  }
}

// User session utilities
export interface User {
  id: string;
  name: string;
  email: string;
  isAuthenticated: boolean;
}

export class SessionManager {
  private static USER_KEY = 'user';

  static getUser(): User | null {
    const saved = localStorage.getItem(this.USER_KEY);
    return saved ? JSON.parse(saved) : null;
  }

  static setUser(user: User): void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    EventBus.dispatch('user:updated', { user });
  }

  static clearUser(): void {
    localStorage.removeItem(this.USER_KEY);
    EventBus.dispatch('user:logout', {});
  }

  static isAuthenticated(): boolean {
    const user = this.getUser();
    return user?.isAuthenticated ?? false;
  }
}
