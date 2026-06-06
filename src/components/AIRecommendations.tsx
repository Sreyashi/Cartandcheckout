import { Sparkles, Plus } from 'lucide-react';
import { Product, CartItem } from '../types';
import { products } from '../data/products';
import { trackEvent } from '../analytics';

interface AIRecommendationsProps {
  items: CartItem[];
  gap: number;
  qualifies: boolean;
  onAddToCart: (product: Product) => void;
}

export default function AIRecommendations({ items, gap, qualifies, onAddToCart }: AIRecommendationsProps) {
  if (qualifies || gap <= 0) return null;

  const cartIds = new Set(items.map((i) => i.product.id));

  const recommendations = products
    .filter((p) => !cartIds.has(p.id) && p.price <= gap)
    .sort((a, b) => b.price - a.price)
    .slice(0, 3);

  if (recommendations.length === 0) return null;

  return (
    <div className="px-5 py-4 border-b border-gray-100">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-4 h-4 text-amber-500" />
        <span className="text-sm font-semibold text-gray-900">Smart Picks</span>
        <span className="text-[11px] bg-amber-50 text-amber-700 font-medium px-2 py-0.5 rounded-full">
          AI Suggested
        </span>
      </div>
      <p className="text-xs text-gray-500 mb-3">
        Add any of these to reach free shipping:
      </p>
      <div className="space-y-2.5">
        {recommendations.map((product) => (
          <div
            key={product.id}
            onClick={() => {
              trackEvent('recommendation_clicked', { itemId: product.id, itemName: product.name, itemValue: product.price });
              onAddToCart(product);
            }}
            className="flex items-center gap-3 bg-gray-50 rounded-xl p-3 hover:bg-gray-100 transition-colors group cursor-pointer"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-11 h-11 rounded-lg object-cover shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-gray-800 truncate">{product.name}</p>
              <p className="text-xs text-gray-500">${product.price.toFixed(2)}</p>
            </div>
            <div className="shrink-0 w-7 h-7 flex items-center justify-center rounded-lg bg-white border border-gray-200 text-gray-600 group-hover:bg-gray-900 group-hover:text-white group-hover:border-gray-900 transition-all duration-200">
              <Plus className="w-3.5 h-3.5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
