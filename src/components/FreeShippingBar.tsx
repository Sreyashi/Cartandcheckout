import { Truck } from 'lucide-react';

interface FreeShippingBarProps {
  subtotal: number;
  gap: number;
  progress: number;
  qualifies: boolean;
}

export default function FreeShippingBar({ subtotal, gap, progress, qualifies }: FreeShippingBarProps) {
  return (
    <div className="px-5 py-4 border-b border-gray-100">
      <div className="flex items-center gap-2 mb-2.5">
        <Truck className="w-4 h-4 text-emerald-600" />
        {qualifies ? (
          <span className="text-sm font-semibold text-emerald-700">Free shipping unlocked!</span>
        ) : (
          <span className="text-sm text-gray-600">
            Add <span className="font-semibold text-gray-900">${gap.toFixed(2)}</span> more for free shipping
          </span>
        )}
      </div>
      <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${
            qualifies
              ? 'bg-gradient-to-r from-emerald-500 to-emerald-400'
              : 'bg-gradient-to-r from-gray-700 to-gray-500'
          }`}
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      <div className="flex justify-between mt-1.5">
        <span className="text-[11px] text-gray-400">${subtotal.toFixed(2)}</span>
        <span className="text-[11px] text-gray-400">$100.00</span>
      </div>
    </div>
  );
}
