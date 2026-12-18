import React from 'react';
import { PAYMENT_ACCOUNTS } from '../data/products';

interface FooterProps {
  onSelectCategory: (category: 'all' | 'pink-salt' | 'pure-spices' | 'homemade-blends' | 'bundles') => void;
  onOpenTracker: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, onOpenTracker }) => {
  return (
    <footer className="border-t border-[#E5E1D9] bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#E5E1D9]">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-display text-2xl font-semibold text-[#181715]">ANSHAAL NATURALS</p>
            <p className="mt-3 text-xs leading-relaxed text-[#5C5852]">
              Organic, homemade stone-ground spices and authentic Khewra Himalayan pink salt—packed
              fresh in small weekly batches for homes in Pakistan and around the world.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#181715]">Shop</p>
            <ul className="mt-3 space-y-2 text-xs text-[#5C5852]">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('all')}
                  className="hover:text-[#181715] transition-colors cursor-pointer"
                >
                  All Harvest Products
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('pink-salt')}
                  className="hover:text-[#181715] transition-colors cursor-pointer"
                >
                  Khewra Himalayan Pink Salt
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('pure-spices')}
                  className="hover:text-[#181715] transition-colors cursor-pointer"
                >
                  Pure Organic Spices
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('homemade-blends')}
                  className="hover:text-[#181715] transition-colors cursor-pointer"
                >
                  Homemade Spice Blends
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('bundles')}
                  className="hover:text-[#181715] transition-colors cursor-pointer"
                >
                  Pantry &amp; Gift Bundles
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#181715]">Payments &amp; Delivery</p>
            <ul className="mt-3 space-y-2 text-xs text-[#5C5852]">
              <li>Visa &amp; Mastercard (Worldwide)</li>
              <li>JazzCash ({PAYMENT_ACCOUNTS.jazzcash.mobileNumber})</li>
              <li>Direct Bank Transfer &amp; IBAN Wire</li>
              <li>Cash on Delivery (Across Pakistan)</li>
              <li>
                <button
                  type="button"
                  onClick={onOpenTracker}
                  className="text-[#1B4332] font-medium hover:underline cursor-pointer"
                >
                  Track an Existing Order
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#181715]">Customer Care</p>
            <ul className="mt-3 space-y-2 text-xs text-[#5C5852]">
              <li>WhatsApp &amp; Orders: +92 300 8421956</li>
              <li>Email: care@anshaalnaturals.com</li>
              <li>Dispatch Hub: Punjab, Pakistan</li>
              <li>Worldwide Courier: DHL Express &amp; TCS</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#5C5852]">
          <p>&copy; {new Date().getFullYear()} ANSHAAL NATURALS. All rights reserved.</p>
          <p>Pure Spices · Authentic Khewra Pink Salt · Worldwide Delivery</p>
        </div>
      </div>
    </footer>
  );
};
