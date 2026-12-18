import React, { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { formatMoney } from '../data/products';
import type { CurrencyCode, Product } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  currency: CurrencyCode;
  onOpenDetails: (product: Product) => void;
  onQuickAdd: (product: Product, variantId: string, grind?: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  onOpenDetails,
  onQuickAdd,
}) => {
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);
  const [justAdded, setJustAdded] = useState(false);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickAdd(product, selectedVariant.id, product.grindOptions?.[0]);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col bg-white rounded-lg border border-[#E5E1D9] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Uniform 4:3 imagery taking ~65-70% of visual prominence */}
      <button
        type="button"
        onClick={() => onOpenDetails(product)}
        aria-label={`View details for ${product.name}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2F0EC] text-left cursor-pointer focus-visible:outline-offset-[-2px]"
      >
        <ResilientImage
          src={product.image}
          alt={product.imageAlt}
          title={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </button>

      {/* Identical field order across all cards */}
      <div className="flex flex-col flex-1 p-5">
        {/* Clean unboxed metadata with typographic separator */}
        <div className="flex items-center justify-between gap-2 text-xs text-[#5C5852]">
          <span className="truncate">
            {product.categoryLabel}
            {product.featuredNote ? ` · ${product.featuredNote}` : ''}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onOpenDetails(product)}
          className="mt-1.5 text-left cursor-pointer"
        >
          <h3 className="font-display text-xl font-semibold text-[#181715] group-hover:text-[#1B4332] transition-colors leading-snug">
            {product.name}
          </h3>
        </button>

        <p className="mt-2 text-sm text-[#5C5852] leading-relaxed line-clamp-2">
          {product.shortDescription}
        </p>

        {/* Compact weight selector */}
        <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label={`Pack sizes for ${product.name}`}>
          {product.variants.map((variant) => {
            const active = variant.id === selectedVariant.id;
            return (
              <button
                key={variant.id}
                type="button"
                onClick={() => setSelectedVariantId(variant.id)}
                className={`px-2.5 py-1 text-xs rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-[#1B4332] bg-[#1B4332]/8 text-[#1B4332] font-medium'
                    : 'border-[#E5E1D9] text-[#5C5852] hover:border-[#181715]/40 hover:text-[#181715]'
                }`}
              >
                {variant.label}
              </button>
            );
          })}
        </div>

        {/* Aligned price baseline + action */}
        <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-[#E5E1D9]/70 mt-5">
          <div>
            <p className="text-[15px] font-semibold text-[#181715] tabular-nums">
              {formatMoney(selectedVariant.pricePkr, currency)}
            </p>
            <p className="text-[11px] text-[#5C5852]">{product.origin}</p>
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            className={`inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              justAdded
                ? 'bg-[#133124] text-white'
                : 'bg-[#1B4332] hover:bg-[#133124] text-white'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add to Bag</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
