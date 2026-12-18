import React from 'react';
import { Globe } from 'lucide-react';
import { formatMoney, SHIPPING_ZONES } from '../data/products';
import type { CurrencyCode } from '../types/store';

interface CraftAndDeliverySectionProps {
  currency: CurrencyCode;
  selectedZoneId: string;
  onSelectZone: (zoneId: string) => void;
}

const CRAFT_PILLARS = [
  {
    index: '01.',
    title: 'Direct Farm & Khewra Sourcing',
    body: 'We buy whole turmeric rhizomes, sun-dried red chilies, and unrefined pink salt directly from trusted Punjab growers and Khewra salt seams—skipping commercial middlemen and dusty warehouses.',
  },
  {
    index: '02.',
    title: 'Homemade Small-Batch Stone Milling',
    body: 'Spices are hand-sorted, washed, dried under natural sunlight, and milled slowly in cool micro-batches every week. Cool grinding protects aromatic volatile oils so a single spoon transforms your dish.',
  },
  {
    index: '03.',
    title: 'Aroma-Locked Worldwide Packing',
    body: 'Every domestic jar and international export parcel is double-sealed against moisture and light immediately after grinding, arriving crisp and fragrant whether you live in Lahore, Dubai, London, or Toronto.',
  },
];

const CUSTOMER_REVIEWS = [
  {
    quote:
      'After switching to Anshaal Naturals haldi and garam masala, my family immediately noticed the richer aroma in everyday curries. Our 2kg export parcel reached Manchester in six days completely intact.',
    name: 'Dr. Farah Mahmood',
    role: 'Home Cook & Pediatrician',
    location: 'Manchester, United Kingdom',
  },
  {
    quote:
      'Finding truly clean Khewra pink salt without grit or bleached crystals used to be difficult. Ordering with JazzCash took two minutes and the package arrived in Islamabad within 48 hours.',
    name: 'Kamran Qureshi',
    role: 'Culinary Consultant, Kitchen Craft',
    location: 'Islamabad, Pakistan',
  },
];

export const CraftAndDeliverySection: React.FC<CraftAndDeliverySectionProps> = ({
  currency,
  selectedZoneId,
  onSelectZone,
}) => {
  const activeZone =
    SHIPPING_ZONES.find((z) => z.id === selectedZoneId) || SHIPPING_ZONES[0];

  return (
    <section id="craft" className="border-t border-[#E5E1D9] bg-[#F2F0EC]/55">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-16 lg:space-y-20">
        {/* Craftsmanship Editorial Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-[#5C5852]">Our Craft &amp; Purity Promise</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#181715] leading-tight text-balance">
              Prepared like a family kitchen, packed for the world.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5C5852]">
              Every pouch and jar carries a single promise: pure whole ingredients, honest weight,
              and zero shortcuts.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {CRAFT_PILLARS.map((pillar) => (
              <div key={pillar.index} className="pt-4 border-t border-[#E5E1D9]">
                <h3 className="font-display text-xl font-semibold text-[#181715]">
                  <span className="text-[#1B4332] mr-1.5 tabular-nums">{pillar.index}</span>
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5852]">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Worldwide Delivery & Payment Estimator */}
        <div className="bg-white rounded-lg border border-[#E5E1D9] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5E1D9]">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#1B4332]">
                <Globe className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Worldwide Shipping Calculator</span>
              </div>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#181715] text-balance">
                Delivered fresh across Pakistan and over 45 countries.
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5 p-1 bg-[#F2F0EC] rounded-lg" role="tablist" aria-label="Shipping regions">
              {SHIPPING_ZONES.map((zone) => {
                const active = zone.id === activeZone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onSelectZone(zone.id)}
                    className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#181715] shadow-sm'
                        : 'text-[#5C5852] hover:text-[#181715]'
                    }`}
                  >
                    {zone.id === 'pakistan'
                      ? 'Pakistan'
                      : zone.id === 'gulf'
                        ? 'Middle East'
                        : zone.id === 'uk-europe'
                          ? 'UK & Europe'
                          : zone.id === 'north-america'
                            ? 'USA & Canada'
                            : zone.id === 'asia-pacific'
                              ? 'Asia & Aus'
                              : 'Worldwide'}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-[#5C5852]">Selected Region</p>
              <p className="mt-1 text-base font-semibold text-[#181715]">{activeZone.name}</p>
              <p className="mt-1.5 text-xs text-[#5C5852] leading-relaxed">
                {activeZone.countriesSummary}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#5C5852]">Courier &amp; Transit Time</p>
              <p className="mt-1 text-base font-semibold text-[#181715] tabular-nums">
                {activeZone.estimatedDays}
              </p>
              <p className="mt-1.5 text-xs text-[#5C5852]">{activeZone.courier}</p>
            </div>
            <div>
              <p className="text-xs text-[#5C5852]">Shipping Rate</p>
              <p className="mt-1 text-base font-semibold text-[#181715] tabular-nums">
                {formatMoney(activeZone.flatFeePkr, currency)} flat
              </p>
              <p className="mt-1.5 text-xs text-[#1B4332] font-medium tabular-nums">
                Free on orders over {formatMoney(activeZone.freeOverPkr, currency)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#5C5852]">Accepted Payments</p>
              <p className="mt-1 text-sm font-semibold text-[#181715]">
                {activeZone.supportsCod
                  ? 'Card · JazzCash · Bank · COD'
                  : 'Card · Bank Wire (IBAN) · JazzCash'}
              </p>
              <p className="mt-1.5 text-xs text-[#5C5852] leading-relaxed">
                {activeZone.customsNote}
              </p>
            </div>
          </div>
        </div>

        {/* Attributable Customer Testimonials adjacent to craft & shipping proof */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CUSTOMER_REVIEWS.map((review) => (
            <figure
              key={review.name}
              className="bg-white rounded-lg border border-[#E5E1D9] p-6 sm:p-8 flex flex-col justify-between"
            >
              <blockquote className="font-display text-xl sm:text-2xl leading-snug text-[#181715]">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 pt-4 border-t border-[#E5E1D9] text-xs text-[#5C5852]">
                <span className="font-semibold text-[#181715]">{review.name}</span>
                <span aria-hidden="true"> · </span>
                <span>{review.role}</span>
                <span aria-hidden="true"> · </span>
                <span>{review.location}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
