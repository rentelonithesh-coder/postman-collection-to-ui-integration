import { useState } from "react";
import LoginPage from "./components/LoginPage";
import Header from "./components/Header";
import ShopPage from "./components/ShopPage";
import CartDrawer from "./components/CartDrawer";
import CheckoutModal from "./components/CheckoutModal";
import { PRODUCTS } from "./data/db";

export default function App() {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState(PRODUCTS.map(p => ({ ...p })));
  const [cart, setCart] = useState([]); // { cartId, id, name, price, qty, icon, category }
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // ── Auth ──────────────────────────────────────────────────────────────────
  const handleLogin = (u) => setUser(u);
  const handleLogout = () => {
    setUser(null);
    setCart([]);
    setCartOpen(false);
    setCheckoutOpen(false);
    // Reset sold status on logout for fresh session
    setProducts(PRODUCTS.map(p => ({ ...p })));
  };

  // ── Cart ops ──────────────────────────────────────────────────────────────
  const addToCart = (product) => {
    const existing = cart.find(c => c.id === product.id);
    if (existing) return; // already in cart
    setCart(prev => [...prev, {
      cartId: `${product.id}-${Date.now()}`,
      id: product.id,
      name: product.name,
      price: product.price,
      qty: 1,
      icon: product.icon,
      category: product.category,
    }]);
  };

  const removeFromCart = (cartId) => {
    setCart(prev => prev.filter(c => c.cartId !== cartId));
  };

  const removeFromCartById = (productId) => {
    setCart(prev => prev.filter(c => c.id !== productId));
  };

  // ── Checkout ──────────────────────────────────────────────────────────────
  const handleCheckout = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const handleConfirmOrder = () => {
    // Mark items as sold
    const soldIds = new Set(cart.map(c => c.id));
    setProducts(prev => prev.map(p => soldIds.has(p.id) ? { ...p, sold: true } : p));
    setCart([]);
  };

  const handleCloseCheckout = () => {
    setCheckoutOpen(false);
  };

  // ── Render ────────────────────────────────────────────────────────────────
  if (!user) return <LoginPage onLogin={handleLogin} />;

  return (
    <>
      <Header
        user={user}
        cartCount={cart.length}
        onCartOpen={() => setCartOpen(true)}
        onLogout={handleLogout}
      />

      <main>
        <ShopPage
          products={products}
          cart={cart}
          onAdd={addToCart}
          onRemove={removeFromCartById}
        />
      </main>

      <CartDrawer
        cart={cart}
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />

      <CheckoutModal
        cart={cart}
        user={user}
        open={checkoutOpen}
        onClose={handleCloseCheckout}
        onConfirm={handleConfirmOrder}
      />

      {/* Keyframe for spinner */}
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        button:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
        input:focus { border-color: var(--accent) !important; }
        select:focus { border-color: var(--accent) !important; }
        .cart-btn:hover { background: var(--surface2) !important; }
        .add-btn:hover { opacity: 0.9; transform: translateY(-1px); }
        @media (max-width: 600px) {
          .cart-label { display: none; }
        }
      `}</style>
    </>
  );
}
