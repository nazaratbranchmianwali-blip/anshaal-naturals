import React, { useEffect, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { formatMoney } from '../data/products';
import type { CurrencyCode, Product } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  currency: CurrencyCode;
  onClose: () => void;
  onAddToCart: (product: Product, variantId: string, quantity: number, grind?: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  currency,
  onClose,
  onAddToCart,
}) => {
  const [variantId, setVariantId] = useState('');
  const [grind, setGrind] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setVariantId(product.variants[0].id);
      setGrind(product.grindOptions?.[0]);
      setQuantity(1);
      setAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const selectedVariant =
    product.variants.find((v) => v.id === variantId) || product.variants[0];

  const handleAdd = () => {
    onAddToCart(product, selectedVariant.id, quantity, grind);
    setAdded(true);
    window.setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#181715]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAFAF8] rounded-xl border border-[#E5E1D9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-md bg-white/90 hover:bg-white border border-[#E5E1D9] text-[#181715] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Contiguous Purchase Module: gallery left, purchase panel right */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 bg-[#F2F0EC] p-6 sm:p-8 flex flex-col justify-between">
            <div className="aspect-[4/3] w-full rounded-lg overflow-hidden border border-[#E5E1D9] bg-white">
              <ResilientImage
                src={product.image}
                alt={product.imageAlt}
                title={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-6 pt-5 border-t border-[#E5E1D9] space-y-2.5 text-xs text-[#5C5852]">
              <div className="flex justify-between gap-4">
                <span className="font-medium text-[#181715]">Origin</span>
                <span className="text-right">{product.origin}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="font-medium text-[#181715]">Method</span>
                <span className="text-right">{product.harvestMethod}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="font-medium text-[#181715]">Shelf Life</span>
                <span className="text-right">{product.shelfLife}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col">
            <p className="text-xs text-[#5C5852]">
              {product.categoryLabel} · In Stock · Ships Worldwide
            </p>
            <h2
              id="pdp-title"
              className="mt-2 font-display text-3xl font-semibold text-[#181715] leading-tight text-balance"
            >
              {product.name}
            </h2>
            <p className="mt-1.5 text-sm text-[#5C5852]">{product.tagline}</p>

            <p className="mt-5 text-2xl font-semibold text-[#181715] tabular-nums">
              {formatMoney(selectedVariant.pricePkr * quantity, currency)}
              {quantity > 1 && (
                <span className="ml-2 text-xs font-normal text-[#5C5852]">
                  ({formatMoney(selectedVariant.pricePkr, currency)} each)
                </span>
              )}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#5C5852]">
              {product.fullDescription}
            </p>

            {/* Pack Weight Selection */}
            <div className="mt-6">
              <p className="text-xs font-semibold text-[#181715] mb-2">Pack Size</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => {
                  const active = v.id === selectedVariant.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setVariantId(v.id)}
                      className={`px-3.5 py-2 min-h-[40px] rounded-md border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'border-[#1B4332] bg-[#1B4332] text-white'
                          : 'border-[#E5E1D9] bg-white text-[#181715] hover:border-[#1B4332]'
                      }`}
                    >
                      {v.label} — {formatMoney(v.pricePkr, currency)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Grind / Texture Selection */}
            {product.grindOptions && product.grindOptions.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-semibold text-[#181715] mb-2">Grind &amp; Texture</p>
                <div className="flex flex-wrap gap-2">
                  {product.grindOptions.map((option) => {
                    const active = grind === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setGrind(option)}
                        className={`px-3.5 py-2 min-h-[40px] rounded-md border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'border-[#1B4332] bg-[#1B4332]/10 text-[#1B4332]'
                            : 'border-[#E5E1D9] bg-white text-[#5C5852] hover:text-[#181715]'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity + Primary CTA */}
            <div className="mt-6 flex items-center gap-3">
              <div className="inline-flex items-center border border-[#E5E1D9] rounded-md bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-11 flex items-center justify-center text-[#181715] hover:bg-[#F2F0EC] transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums text-[#181715]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-11 flex items-center justify-center text-[#181715] hover:bg-[#F2F0EC] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-md bg-[#1B4332] hover:bg-[#133124] text-white text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <span>Add to Bag · {formatMoney(selectedVariant.pricePkr * quantity, currency)}</span>
                )}
              </button>
            </div>

            {/* Ingredients & Purity Note */}
            <div className="mt-6 pt-5 border-t border-[#E5E1D9]">
              <p className="text-xs font-semibold text-[#181715]">Ingredients</p>
              <p className="mt-1 text-xs leading-relaxed text-[#5C5852]">{product.ingredients}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
