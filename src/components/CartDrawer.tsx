import React, { useEffect } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CURRENCIES, formatMoney, PRODUCTS, SHIPPING_ZONES } from '../data/products';
import type { CartItem, CurrencyCode } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  currency: CurrencyCode;
  selectedZoneId: string;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onChangeCurrency: (currency: CurrencyCode) => void;
  onChangeZone: (zoneId: string) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  currency,
  selectedZoneId,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onChangeCurrency,
  onChangeZone,
  onCheckout,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const zone = SHIPPING_ZONES.find((z) => z.id === selectedZoneId) || SHIPPING_ZONES[0];

  const resolvedItems = items
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      const variant = product?.variants.find((v) => v.id === item.variantId);
      if (!product || !variant) return null;
      return { item, product, variant };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotalPkr = resolvedItems.reduce(
    (sum, entry) => sum + entry.variant.pricePkr * entry.item.quantity,
    0,
  );
  const qualifiesForFreeShipping = subtotalPkr >= zone.freeOverPkr;
  const shippingPkr = resolvedItems.length === 0 ? 0 : qualifiesForFreeShipping ? 0 : zone.flatFeePkr;
  const totalPkr = subtotalPkr + shippingPkr;
  const remainingForFreePkr = Math.max(0, zone.freeOverPkr - subtotalPkr);
  const progressPct = Math.min(100, Math.round((subtotalPkr / zone.freeOverPkr) * 100));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#181715]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#FAFAF8] h-full flex flex-col border-l border-[#E5E1D9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[#E5E1D9] flex items-center justify-between gap-4 bg-white">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#181715]">Your Bag</h2>
            <p className="text-xs text-[#5C5852] tabular-nums">
              {resolvedItems.reduce((sum, e) => sum + e.item.quantity, 0)} items selected
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#E5E1D9] text-[#181715] hover:bg-[#F2F0EC] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Free Shipping Threshold Progress */}
        {resolvedItems.length > 0 && (
          <div className="px-6 py-3.5 bg-[#F2F0EC]/75 border-b border-[#E5E1D9]">
            <p className="text-xs text-[#181715]">
              {qualifiesForFreeShipping ? (
                <span className="font-medium text-[#1B4332]">
                  Unlocked: Free shipping to {zone.name}
                </span>
              ) : (
                <span>
                  Add{' '}
                  <strong className="tabular-nums font-semibold">
                    {formatMoney(remainingForFreePkr, currency)}
                  </strong>{' '}
                  more for free delivery to {zone.name}
                </span>
              )}
            </p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-[#E5E1D9] overflow-hidden">
              <div
                className="h-full bg-[#1B4332] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {resolvedItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#5C5852]/50 mb-4" strokeWidth={1.5} aria-hidden="true" />
              <p className="font-display text-2xl font-semibold text-[#181715]">Your bag is empty</p>
              <p className="mt-2 text-sm text-[#5C5852] max-w-xs">
                Explore our fresh stone-ground spices and authentic Khewra Himalayan pink salt.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-5 py-2.5 min-h-[42px] rounded-md bg-[#1B4332] hover:bg-[#133124] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Browse Spices
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5E1D9]">
              {resolvedItems.map(({ item, product, variant }) => (
                <li key={item.key} className="py-4 first:pt-0 flex gap-4">
                  <div className="w-20 h-20 rounded-md overflow-hidden border border-[#E5E1D9] bg-[#F2F0EC] shrink-0">
                    <ResilientImage
                      src={product.image}
                      alt={product.imageAlt}
                      title={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#181715] leading-snug truncate">
                        {product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${product.name}`}
                        className="text-[#5C5852] hover:text-[#9E473B] p-1 transition-colors shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs text-[#5C5852]">
                      {variant.label}
                      {item.grind ? ` · ${item.grind}` : ''}
                    </p>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-[#E5E1D9] rounded bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[#181715] hover:bg-[#F2F0EC] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[#181715] hover:bg-[#F2F0EC] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[#181715] tabular-nums">
                        {formatMoney(variant.pricePkr * item.quantity, currency)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        {resolvedItems.length > 0 && (
          <div className="p-6 border-t border-[#E5E1D9] bg-white space-y-4">
            {/* Destination & Currency quick selectors */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="cart-zone" className="block text-[11px] font-medium text-[#5C5852] mb-1">
                  Deliver To
                </label>
                <select
                  id="cart-zone"
                  value={selectedZoneId}
                  onChange={(e) => onChangeZone(e.target.value)}
                  className="w-full h-9 px-2.5 text-xs rounded-md border border-[#E5E1D9] bg-[#FAFAF8] text-[#181715]"
                >
                  {SHIPPING_ZONES.map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="cart-currency" className="block text-[11px] font-medium text-[#5C5852] mb-1">
                  Currency
                </label>
                <select
                  id="cart-currency"
                  value={currency}
                  onChange={(e) => onChangeCurrency(e.target.value as CurrencyCode)}
                  className="w-full h-9 px-2.5 text-xs rounded-md border border-[#E5E1D9] bg-[#FAFAF8] text-[#181715]"
                >
                  {Object.values(CURRENCIES).map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5 text-sm pt-2 border-t border-[#E5E1D9]">
              <div className="flex justify-between text-[#5C5852]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#181715]">
                  {formatMoney(subtotalPkr, currency)}
                </span>
              </div>
              <div className="flex justify-between text-[#5C5852]">
                <span>Shipping ({zone.estimatedDays})</span>
                <span className="tabular-nums text-[#181715]">
                  {shippingPkr === 0 ? 'Free' : formatMoney(shippingPkr, currency)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E5E1D9] text-base font-semibold text-[#181715]">
                <span>Estimated Total</span>
                <span className="tabular-nums">{formatMoney(totalPkr, currency)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-md bg-[#1B4332] hover:bg-[#133124] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <p className="text-center text-[11px] text-[#5C5852]">
              Card · JazzCash · Bank Account · Cash on Delivery
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
