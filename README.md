# E-Commerce Micro Frontend Platform

A fully functional e-commerce platform demonstrating **Micro Frontend Architecture** using **Webpack Module Federation**. This project showcases how independent teams can develop, deploy, and maintain different parts of an application using different technologies.

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     Shell Application                        │
│                   (React - Port 3000)                        │
│  ┌────────────────────────────────────────────────────┐    │
│  │  Navigation │ Routing │ Shared State │ Integration │    │
│  └────────────────────────────────────────────────────┘    │
└───────────┬─────────────┬──────────────┬──────────────┬────┘
            │             │              │              │
    ┌───────▼──────┐ ┌───▼───────┐ ┌───▼──────┐ ┌────▼──────┐
    │   Products   │ │   Cart    │ │ Checkout │ │  Account  │
    │    (React)   │ │  (Vue.js) │ │ (React)  │ │  (React)  │
    │  Port 3001   │ │ Port 3002 │ │Port 3003 │ │ Port 3004 │
    └──────────────┘ └───────────┘ └──────────┘ └───────────┘
```

## 🎯 Key Features

### Micro Frontends
- **Shell App** - Container application with routing and navigation
- **Products** - Product catalog with browsing and search (React)
- **Cart** - Shopping cart management (Vue.js)
- **Checkout** - Multi-step checkout process (React)
- **User Account** - Profile management and order history (React)

### Technology Showcase
- ✅ **Module Federation** - Runtime integration of micro frontends
- ✅ **Technology Diversity** - React + Vue.js working together
- ✅ **Independent Deployment** - Each app runs on separate ports
- ✅ **Shared Dependencies** - Singleton sharing of React/Vue
- ✅ **Event-Driven Communication** - Custom events for cross-app messaging
- ✅ **Local State Management** - LocalStorage + Event Bus
- ✅ **TypeScript** - Type safety across applications

## 📁 Project Structure

```
microfe/
├── shell/                    # Container application (Port 3000)
│   ├── src/
│   │   ├── App.tsx          # Main app with routing
│   │   ├── App.css          # Global styles
│   │   └── index.tsx        # Entry point
│   ├── webpack.config.js    # Module Federation config
│   └── package.json
│
├── products/                 # Products micro frontend (Port 3001)
│   ├── src/
│   │   ├── ProductsApp.tsx  # Product catalog
│   │   └── ProductsApp.css
│   ├── webpack.config.js
│   └── package.json
│
├── cart/                     # Cart micro frontend (Port 3002)
│   ├── src/
│   │   ├── CartApp.vue      # Vue cart component
│   │   └── main.ts
│   ├── webpack.config.js
│   └── package.json
│
├── checkout/                 # Checkout micro frontend (Port 3003)
│   ├── src/
│   │   ├── CheckoutApp.tsx  # Multi-step checkout
│   │   └── CheckoutApp.css
│   ├── webpack.config.js
│   └── package.json
│
├── user-account/             # User account micro frontend (Port 3004)
│   ├── src/
│   │   ├── UserAccountApp.tsx
│   │   └── UserAccountApp.css
│   ├── webpack.config.js
│   └── package.json
│
└── shared/                   # Shared utilities
    └── utils.ts             # Common types and utilities
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Git

### Installation

1. **Install dependencies for all micro frontends:**

```powershell
# Shell application
cd shell
npm install

# Products micro frontend
cd ../products
npm install

# Cart micro frontend
cd ../cart
npm install

# Checkout micro frontend
cd ../checkout
npm install

# User account micro frontend
cd ../user-account
npm install
```

### Running the Application

You need to run **ALL 5 applications** simultaneously. Open 5 separate terminals:

**Terminal 1 - Shell (Port 3000):**
```powershell
cd shell
npm start
```

**Terminal 2 - Products (Port 3001):**
```powershell
cd products
npm start
```

**Terminal 3 - Cart (Port 3002):**
```powershell
cd cart
npm start
```

**Terminal 4 - Checkout (Port 3003):**
```powershell
cd checkout
npm start
```

**Terminal 5 - User Account (Port 3004):**
```powershell
cd user-account
npm start
```

### Access the Application

Once all services are running, open your browser:

🌐 **Main Application:** http://localhost:3000

Individual micro frontends (for standalone testing):
- Products: http://localhost:3001
- Cart: http://localhost:3002
- Checkout: http://localhost:3003
- User Account: http://localhost:3004

## 🔧 How It Works

### Module Federation Configuration

Each micro frontend exposes components through Webpack Module Federation:

```javascript
// products/webpack.config.js
new ModuleFederationPlugin({
  name: 'products',
  filename: 'remoteEntry.js',
  exposes: {
    './ProductsApp': './src/ProductsApp',
  },
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
  },
})
```

The shell app consumes these remotes:

```javascript
// shell/webpack.config.js
new ModuleFederationPlugin({
  name: 'shell',
  remotes: {
    products: 'products@http://localhost:3001/remoteEntry.js',
    cart: 'cart@http://localhost:3002/remoteEntry.js',
    // ... other remotes
  },
})
```

### Cross-App Communication

Apps communicate via **Custom Events**:

```typescript
// Adding to cart (Products app)
const cartEvent = new CustomEvent('cart:add', {
  detail: { product }
});
window.dispatchEvent(cartEvent);

// Listening for cart updates (Shell app)
window.addEventListener('cart:updated', (event) => {
  setCartCount(event.detail.count);
});
```

### State Management

- **LocalStorage** - Persists cart data across page reloads
- **Custom Events** - Real-time synchronization between micro frontends
- **Event Bus** - Centralized event management (see `shared/utils.ts`)

## 🎨 Features Demonstrated

### Products Micro Frontend
- Product grid with category filtering
- Product detail view
- Add to cart functionality
- React Router navigation

### Cart Micro Frontend (Vue.js)
- Cart item management
- Quantity adjustment
- Price calculations
- Vue 3 Composition API
- Responsive design

### Checkout Micro Frontend
- Multi-step form (Shipping → Payment → Review)
- Form validation
- Order processing simulation
- Order confirmation

### User Account Micro Frontend
- Profile settings
- Order history
- Account dashboard
- Nested routing

## 📚 Learning Points

### Micro Frontend Benefits (Demonstrated)
✅ **Team Independence** - Each app has its own package.json and dependencies  
✅ **Technology Flexibility** - React and Vue.js working together  
✅ **Isolated Development** - Each app can be developed/tested standalone  
✅ **Incremental Upgrades** - Upgrade one micro frontend without affecting others  
✅ **Scalability** - Add new micro frontends without touching existing code

### Challenges & Solutions
❗ **Challenge:** Shared dependencies causing conflicts  
✅ **Solution:** Singleton sharing in Module Federation

❗ **Challenge:** Cross-app communication  
✅ **Solution:** Custom events + Event Bus pattern

❗ **Challenge:** State persistence  
✅ **Solution:** LocalStorage + event synchronization

## 🛠️ Development Tips

### Testing Individual Micro Frontends
Each micro frontend can run standalone:
```powershell
cd products
npm start
# Visit http://localhost:3001
```

### Debugging Module Federation
Check browser console for:
- `remoteEntry.js` loading errors
- Shared dependency conflicts
- Event dispatching/listening

### Common Issues

**Problem:** Shell app shows "Loading..." forever  
**Solution:** Ensure all micro frontend servers are running

**Problem:** Cart count not updating  
**Solution:** Check Custom Events are being dispatched correctly

**Problem:** TypeScript errors in shell  
**Solution:** Create type declarations for remote modules:
```typescript
declare module 'products/ProductsApp';
declare module 'cart/CartApp';
```

## 📦 Building for Production

```powershell
# Build all micro frontends
cd shell && npm run build
cd ../products && npm run build
cd ../cart && npm run build
cd ../checkout && npm run build
cd ../user-account && npm run build
```

For production deployment:
1. Deploy each micro frontend to separate domains/paths
2. Update `webpack.config.js` remotes with production URLs
3. Configure CORS headers appropriately
4. Use CDN for static assets

## 🔮 Future Enhancements

- [ ] Add authentication with JWT
- [ ] Implement real API integration
- [ ] Add unit and integration tests
- [ ] Set up CI/CD pipeline
- [ ] Add error boundaries
- [ ] Implement service worker for offline support
- [ ] Add analytics and monitoring
- [ ] Server-side rendering (SSR)

## 📖 Resources

- [Webpack Module Federation Docs](https://webpack.js.org/concepts/module-federation/)
- [Micro Frontends Pattern](https://martinfowler.com/articles/micro-frontends.html)
- [Module Federation Examples](https://github.com/module-federation/module-federation-examples)

## 🤝 Contributing

This is a learning project. Feel free to:
- Add new micro frontends
- Implement new features
- Improve the architecture
- Share your learnings

## 📝 License

MIT License - Feel free to use this project for learning and experimentation.

---

**Built with ❤️ to demonstrate Micro Frontend Architecture**

*Each micro frontend is independently developed, deployed, and maintained while working together seamlessly in the shell application.*
