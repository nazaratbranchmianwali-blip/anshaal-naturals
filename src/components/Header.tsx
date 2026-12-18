import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenTracker: () => void;
  onSelectPinkSalt: () => void;
  onSelectShop: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onOpenTracker,
  onSelectPinkSalt,
  onSelectShop,
}) => {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavAction = (fn: () => void) => {
    setMobileMenuOpen(false);
    fn();
  };

  return (
    <>
      {showAnnouncement && (
        <div className="bg-[#1B4332] text-[#FAFAF8] text-xs px-4 py-2">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <p className="truncate text-center flex-1 font-normal tracking-wide">
              Worldwide Express Delivery · Free Shipping across Pakistan on orders over PKR 3,500
            </p>
            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="Dismiss shipping announcement"
              className="text-[#FAFAF8]/80 hover:text-white p-0.5 shrink-0 transition-colors"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-[#E5E1D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#181715] whitespace-nowrap shrink-0"
          >
            ANSHAAL NATURALS
          </a>

          {/* Zone 2: 4 concise single-line text navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5C5852]"
          >
            <a
              href="#collection"
              onClick={(e) => {
                e.preventDefault();
                onSelectShop();
              }}
              className="hover:text-[#181715] hover:underline underline-offset-4 decoration-[#1B4332]/50 transition-colors whitespace-nowrap shrink-0"
            >
              Shop
            </a>
            <a
              href="#collection"
              onClick={(e) => {
                e.preventDefault();
                onSelectPinkSalt();
              }}
              className="hover:text-[#181715] hover:underline underline-offset-4 decoration-[#1B4332]/50 transition-colors whitespace-nowrap shrink-0"
            >
              Pink Salt
            </a>
            <a
              href="#craft"
              className="hover:text-[#181715] hover:underline underline-offset-4 decoration-[#1B4332]/50 transition-colors whitespace-nowrap shrink-0"
            >
              Our Craft
            </a>
            <button
              type="button"
              onClick={onOpenTracker}
              className="hover:text-[#181715] hover:underline underline-offset-4 decoration-[#1B4332]/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Track Order
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag, ${cartCount} items`}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-md bg-[#1B4332] hover:bg-[#133124] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span className="tabular-nums">Bag ({cartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#E5E1D9] text-[#181715] hover:bg-[#F2F0EC] transition-colors shrink-0"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation panel */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E5E1D9] bg-[#FAFAF8] px-4 py-4">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => handleNavAction(onSelectShop)}
                className="text-left px-3 py-2.5 text-sm font-medium text-[#181715] hover:bg-[#F2F0EC] rounded-md"
              >
                Shop All Spices
              </button>
              <button
                type="button"
                onClick={() => handleNavAction(onSelectPinkSalt)}
                className="text-left px-3 py-2.5 text-sm font-medium text-[#181715] hover:bg-[#F2F0EC] rounded-md"
              >
                Himalayan Pink Salt
              </button>
              <a
                href="#craft"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-[#181715] hover:bg-[#F2F0EC] rounded-md"
              >
                Our Craft &amp; Worldwide Delivery
              </a>
              <button
                type="button"
                onClick={() => handleNavAction(onOpenTracker)}
                className="text-left px-3 py-2.5 text-sm font-medium text-[#181715] hover:bg-[#F2F0EC] rounded-md"
              >
                Track Order
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
