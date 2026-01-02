// Type declarations for Module Federation remote modules

declare module 'products/ProductsApp' {
  const ProductsApp: React.ComponentType;
  export default ProductsApp;
}

declare module 'cart/CartApp' {
  const CartApp: React.ComponentType;
  export default CartApp;
}

declare module 'checkout/CheckoutApp' {
  const CheckoutApp: React.ComponentType;
  export default CheckoutApp;
}

declare module 'userAccount/UserAccountApp' {
  const UserAccountApp: React.ComponentType;
  export default UserAccountApp;
}
