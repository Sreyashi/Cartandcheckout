import { ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem, Product } from '../types';
import CartItemRow from './CartItemRow';
import FreeShippingBar from './FreeShippingBar';
import AIRecommendations from './AIRecommendations';

interface CartSidebarProps {
  items: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  subtotal: number;
  shippingCost: number;
  total: number;
  totalItems: number;
  freeShippingGap: number;
  freeShippingProgress: number;
  qualifiesForFreeShipping: boolean;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onProceedToCheckout: () => void;
}

export default function CartSidebar({
  items,
  isOpen,
  onClose,
  subtotal,
  shippingCost,
  total,
  totalItems,
  freeShippingGap,
  freeShippingProgress,
  qualifiesForFreeShipping,
  onUpdateQuantity,
  onRemove,
  onAddToCart,
  onProceedToCheckout,
}: CartSidebarProps) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity"
          onClick={onClose}
        />
      )}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-gray-900" />
            <h2 className="text-lg font-bold text-gray-900">Your Cart</h2>
            <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
              {totalItems}
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-sm text-gray-400 hover:text-gray-600 transition-colors font-medium"
          >
            Close
          </button>
        </div>

        <FreeShippingBar
          subtotal={subtotal}
          gap={freeShippingGap}
          progress={freeShippingProgress}
          qualifies={qualifiesForFreeShipping}
        />

        <AIRecommendations
          items={items}
          gap={freeShippingGap}
          qualifies={qualifiesForFreeShipping}
          onAddToCart={onAddToCart}
        />

        <div className="flex-1 overflow-y-auto px-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-gray-400">
              <ShoppingBag className="w-12 h-12 mb-3 stroke-1" />
              <p className="text-sm font-medium">Your cart is empty</p>
              <p className="text-xs mt-1">Add some items to get started</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {items.map((item) => (
                <CartItemRow
                  key={item.product.id}
                  item={item}
                  onUpdateQuantity={onUpdateQuantity}
                  onRemove={onRemove}
                />
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-gray-100 px-5 py-5 space-y-3 bg-white">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Shipping</span>
              <span className={`font-medium ${qualifiesForFreeShipping ? 'text-emerald-600' : 'text-gray-900'}`}>
                {qualifiesForFreeShipping ? 'Free' : `$${shippingCost.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between text-base pt-2 border-t border-gray-100">
              <span className="font-bold text-gray-900">Total</span>
              <span className="font-bold text-gray-900">${total.toFixed(2)}</span>
            </div>
            <button
              onClick={onProceedToCheckout}
              className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3.5 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2 active:scale-[0.98]"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
