<template>
  <div class="cart-app">
    <div class="cart-header">
      <h2>🛒 Shopping Cart</h2>
      <span class="cart-count">{{ cartItems.length }} items</span>
    </div>

    <div v-if="cartItems.length === 0" class="empty-cart">
      <div class="empty-icon">🛍️</div>
      <p>Your cart is empty</p>
      <button class="continue-shopping" @click="goToProducts">
        Continue Shopping
      </button>
    </div>

    <div v-else class="cart-content">
      <div class="cart-items">
        <div 
          v-for="item in cartItems" 
          :key="item.id" 
          class="cart-item"
        >
          <div class="item-image">{{ item.image }}</div>
          <div class="item-details">
            <h3>{{ item.name }}</h3>
            <p class="item-category">{{ item.category }}</p>
          </div>
          <div class="item-quantity">
            <button @click="decrementQuantity(item.id)">-</button>
            <span>{{ item.quantity }}</span>
            <button @click="incrementQuantity(item.id)">+</button>
          </div>
          <div class="item-price">${{ (item.price * item.quantity).toFixed(2) }}</div>
          <button class="remove-btn" @click="removeItem(item.id)">
            🗑️
          </button>
        </div>
      </div>

      <div class="cart-summary">
        <h3>Order Summary</h3>
        <div class="summary-row">
          <span>Subtotal</span>
          <span>${{ subtotal.toFixed(2) }}</span>
        </div>
        <div class="summary-row">
          <span>Shipping</span>
          <span>${{ shipping.toFixed(2) }}</span>
        </div>
        <div class="summary-row">
          <span>Tax (10%)</span>
          <span>${{ tax.toFixed(2) }}</span>
        </div>
        <div class="summary-row total">
          <span>Total</span>
          <span>${{ total.toFixed(2) }}</span>
        </div>
        <button class="checkout-btn" @click="goToCheckout">
          Proceed to Checkout
        </button>
        <button class="continue-shopping-btn" @click="goToProducts">
          Continue Shopping
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed, onMounted, onUnmounted } from 'vue';

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  quantity: number;
}

export default defineComponent({
  name: 'CartApp',
  setup() {
    const cartItems = ref<CartItem[]>([]);

    const subtotal = computed(() => 
      cartItems.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    );

    const shipping = computed(() => 
      cartItems.value.length > 0 ? 10 : 0
    );

    const tax = computed(() => subtotal.value * 0.1);

    const total = computed(() => subtotal.value + shipping.value + tax.value);

    const addToCart = (event: CustomEvent) => {
      const product = event.detail.product;
      const existingItem = cartItems.value.find(item => item.id === product.id);
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cartItems.value.push({ ...product, quantity: 1 });
      }
      
      updateCartCount();
      saveCart();
    };

    const incrementQuantity = (id: number) => {
      const item = cartItems.value.find(item => item.id === id);
      if (item) {
        item.quantity += 1;
        updateCartCount();
        saveCart();
      }
    };

    const decrementQuantity = (id: number) => {
      const item = cartItems.value.find(item => item.id === id);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
        updateCartCount();
        saveCart();
      }
    };

    const removeItem = (id: number) => {
      cartItems.value = cartItems.value.filter(item => item.id !== id);
      updateCartCount();
      saveCart();
    };

    const updateCartCount = () => {
      const count = cartItems.value.reduce((sum, item) => sum + item.quantity, 0);
      const event = new CustomEvent('cart:updated', {
        detail: { count }
      });
      window.dispatchEvent(event);
    };

    const saveCart = () => {
      localStorage.setItem('cart', JSON.stringify(cartItems.value));
    };

    const loadCart = () => {
      const saved = localStorage.getItem('cart');
      if (saved) {
        cartItems.value = JSON.parse(saved);
        updateCartCount();
      }
    };

    const goToProducts = () => {
      window.location.href = '/products';
    };

    const goToCheckout = () => {
      window.location.href = '/checkout';
    };

    onMounted(() => {
      loadCart();
      window.addEventListener('cart:add', addToCart as EventListener);
    });

    onUnmounted(() => {
      window.removeEventListener('cart:add', addToCart as EventListener);
    });

    return {
      cartItems,
      subtotal,
      shipping,
      tax,
      total,
      incrementQuantity,
      decrementQuantity,
      removeItem,
      goToProducts,
      goToCheckout,
    };
  },
});
</script>

<style scoped>
.cart-app {
  animation: fadeIn 0.3s;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #dfe6e9;
}

.cart-header h2 {
  font-size: 2rem;
  color: #2d3436;
}

.cart-count {
  background: #667eea;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: 600;
}

.empty-cart {
  text-align: center;
  padding: 4rem 2rem;
}

.empty-icon {
  font-size: 6rem;
  margin-bottom: 1rem;
}

.empty-cart p {
  font-size: 1.2rem;
  color: #636e72;
  margin-bottom: 2rem;
}

.continue-shopping, .continue-shopping-btn {
  background: #667eea;
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.continue-shopping:hover, .continue-shopping-btn:hover {
  background: #5568d3;
  transform: translateY(-2px);
}

.cart-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-item {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: box-shadow 0.2s;
}

.cart-item:hover {
  box-shadow: 0 4px 16px rgba(0,0,0,0.15);
}

.item-image {
  font-size: 3rem;
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
  border-radius: 8px;
}

.item-details {
  flex: 1;
}

.item-details h3 {
  font-size: 1.1rem;
  margin-bottom: 0.25rem;
  color: #2d3436;
}

.item-category {
  color: #636e72;
  font-size: 0.9rem;
}

.item-quantity {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: #f8f9fa;
  padding: 0.5rem;
  border-radius: 8px;
}

.item-quantity button {
  background: #667eea;
  color: white;
  border: none;
  width: 32px;
  height: 32px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.item-quantity button:hover {
  background: #5568d3;
}

.item-quantity span {
  font-weight: 600;
  min-width: 30px;
  text-align: center;
}

.item-price {
  font-size: 1.3rem;
  font-weight: bold;
  color: #667eea;
  min-width: 100px;
  text-align: right;
}

.remove-btn {
  background: #ff4757;
  color: white;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1.2rem;
  transition: all 0.2s;
}

.remove-btn:hover {
  background: #ee5a6f;
  transform: scale(1.1);
}

.cart-summary {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  height: fit-content;
  position: sticky;
  top: 2rem;
}

.cart-summary h3 {
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  color: #2d3436;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid #dfe6e9;
}

.summary-row.total {
  font-size: 1.3rem;
  font-weight: bold;
  color: #667eea;
  border-bottom: none;
  margin-top: 0.5rem;
  padding-top: 1rem;
  border-top: 2px solid #667eea;
}

.checkout-btn {
  width: 100%;
  background: #00b894;
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  margin-top: 1.5rem;
  transition: all 0.2s;
}

.checkout-btn:hover {
  background: #00a884;
  transform: translateY(-2px);
}

.continue-shopping-btn {
  width: 100%;
  margin-top: 1rem;
}

@media (max-width: 968px) {
  .cart-content {
    grid-template-columns: 1fr;
  }
}
</style>
