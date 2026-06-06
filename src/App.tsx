import { useState } from 'react';
import { ShoppingBag, Zap } from 'lucide-react';
import { View } from './types';
import { useCart } from './hooks/useCart';
import { trackEvent } from './analytics';
import ProductGrid from './components/ProductGrid';
import CartSidebar from './components/CartSidebar';
import CheckoutForm from './components/CheckoutForm';
import EventLog from './components/EventLog';

export default function App() {
  const [view, setView] = useState<View>('shop');
  const cart = useCart();

  if (view === 'checkout') {
    return (
      <>
        <CheckoutForm total={cart.total} onBack={() => setView('shop')} onPlaceOrder={() => {
          trackEvent('checkout_completed', { cartValue: cart.total, freeShipping: cart.qualifiesForFreeShipping });
          cart.clearCart();
        }} />
        <EventLog />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50">
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gray-900 rounded-xl flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-900 leading-tight">VoltEdge</h1>
              <p className="text-[10px] text-gray-400 font-medium tracking-widest uppercase">Premium Electronics</p>
            </div>
          </div>
          <button
            onClick={() => cart.setIsCartOpen(true)}
            className="relative flex items-center gap-2 bg-gray-900 text-white text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-gray-800 transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            Cart
            {cart.totalItems > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-emerald-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {cart.totalItems}
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Shop Our Collection</h2>
          <p className="text-gray-500">Handpicked tech essentials for the modern workspace.</p>
        </div>
        <ProductGrid onAddToCart={cart.addItem} />
      </main>

      <CartSidebar
        items={cart.items}
        isOpen={cart.isCartOpen}
        onClose={() => cart.setIsCartOpen(false)}
        subtotal={cart.subtotal}
        shippingCost={cart.shippingCost}
        total={cart.total}
        totalItems={cart.totalItems}
        freeShippingGap={cart.freeShippingGap}
        freeShippingProgress={cart.freeShippingProgress}
        qualifiesForFreeShipping={cart.qualifiesForFreeShipping}
        onUpdateQuantity={cart.updateQuantity}
        onRemove={cart.removeItem}
        onAddToCart={cart.addItem}
        onProceedToCheckout={() => {
          cart.setIsCartOpen(false);
          setView('checkout');
        }}
      />
      <EventLog />
    </div>
  );
}
