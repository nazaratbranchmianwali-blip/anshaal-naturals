import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onShopNow: () => void;
  onExplorePinkSalt: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onShopNow,
  onExplorePinkSalt,
}) => {
  return (
    <section id="top" className="border-b border-[#E5E1D9]">
      {/* Split-screen editorial hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium text-[#5C5852] tracking-wide mb-4">
                Single-Origin Organic Spices · Khewra Salt Range
              </p>
              <h1 className="font-display text-[clamp(2.5rem,4.2vw,3.75rem)] leading-[1.08] font-semibold text-[#181715] text-balance">
                Pure homemade spices and authentic Himalayan pink salt.
              </h1>
              <p className="mt-6 text-base leading-relaxed text-[#5C5852] max-w-md">
                Sun-dried, hand-cleaned, and stone-ground in small weekly batches without fillers,
                dyes, or preservatives—packed fresh for kitchens across Pakistan and delivered
                worldwide.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onShopNow}
                  className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[44px] rounded-md bg-[#1B4332] hover:bg-[#133124] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Shop the Harvest</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onExplorePinkSalt}
                  className="text-sm font-medium text-[#181715] hover:text-[#1B4332] underline underline-offset-4 decoration-[#181715]/30 hover:decoration-[#1B4332] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                >
                  Explore Pink Salt
                </button>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#E5E1D9] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5C5852]">
              <span>Card</span>
              <span aria-hidden="true">·</span>
              <span>JazzCash</span>
              <span aria-hidden="true">·</span>
              <span>Bank Transfer</span>
              <span aria-hidden="true">·</span>
              <span>Cash on Delivery</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative w-full h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] rounded-lg overflow-hidden bg-[#F2F0EC] border border-[#E5E1D9]">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                title="ANSHAAL NATURALS Harvest"
                priority
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column craft & shipping strip below hero split */}
      <div className="border-t border-[#E5E1D9] bg-[#F2F0EC]/65">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div>
              <p className="text-sm font-semibold text-[#181715]">100% Pure &amp; Organic</p>
              <p className="mt-1 text-xs leading-relaxed text-[#5C5852]">
                Zero artificial colors, starches, or anti-caking chemicals.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#181715]">Homemade Small Batches</p>
              <p className="mt-1 text-xs leading-relaxed text-[#5C5852]">
                Hand-sorted, slow-roasted, and stone-milled weekly for peak aroma.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#181715]">Worldwide Air Delivery</p>
              <p className="mt-1 text-xs leading-relaxed text-[#5C5852]">
                Pakistan 2–4 days · UK, USA, Gulf &amp; Europe 4–9 days via DHL.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#181715]">Flexible Checkout</p>
              <p className="mt-1 text-xs leading-relaxed text-[#5C5852]">
                Pay easily with Card, JazzCash, Bank IBAN, or Cash on Delivery.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
