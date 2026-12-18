import React, { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { CraftAndDeliverySection } from './components/CraftAndDeliverySection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CURRENCIES, PRODUCTS, SAMPLE_DEMO_ORDER } from './data/products';
import type {
  CartItem,
  CurrencyCode,
  OrderRecord,
  Product,
  ProductCategory,
} from './types/store';

const STORAGE_KEYS = {
  cart: 'anshaal_naturals_cart_v1',
  orders: 'anshaal_naturals_orders_v1',
  currency: 'anshaal_naturals_currency_v1',
  zone: 'anshaal_naturals_zone_v1',
};

const CATEGORY_TABS: Array<{ id: ProductCategory; label: string }> = [
  { id: 'all', label: 'All Products' },
  { id: 'pink-salt', label: 'Himalayan Pink Salt' },
  { id: 'pure-spices', label: 'Pure Spices' },
  { id: 'homemade-blends', label: 'Homemade Blends' },
  { id: 'bundles', label: 'Bundles' },
];

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function App() {
  const [category, setCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currency, setCurrency] = useState<CurrencyCode>(() =>
    readStorage<CurrencyCode>(STORAGE_KEYS.currency, 'PKR'),
  );
  const [selectedZoneId, setSelectedZoneId] = useState<string>(() =>
    readStorage<string>(STORAGE_KEYS.zone, 'pakistan'),
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, []),
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(STORAGE_KEYS.orders, [SAMPLE_DEMO_ORDER]),
  );

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [trackerOpen, setTrackerOpen] = useState(false);
  const [trackedOrderId, setTrackedOrderId] = useState<string | undefined>(undefined);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.currency, JSON.stringify(currency));
    } catch {
      // ignore
    }
  }, [currency]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.zone, JSON.stringify(selectedZoneId));
    } catch {
      // ignore
    }
  }, [selectedZoneId]);

  const totalBagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory = category === 'all' || product.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.tagline.toLowerCase().includes(q) ||
        product.categoryLabel.toLowerCase().includes(q) ||
        product.ingredients.toLowerCase().includes(q)
      );
    });
  }, [category, searchQuery]);

  const scrollToCollection = () => {
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategoryAndScroll = (next: ProductCategory) => {
    setCategory(next);
    setSearchQuery('');
    scrollToCollection();
  };

  const handleAddToCart = (
    product: Product,
    variantId: string,
    quantity = 1,
    grind?: string,
  ) => {
    const key = `${product.id}__${variantId}__${grind || 'standard'}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item,
        );
      }
      return [...prev, { key, productId: product.id, variantId, grind, quantity }];
    });
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleOrderCompleted = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const handleOpenTracker = (orderId?: string) => {
    setTrackedOrderId(orderId);
    setTrackerOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#181715]">
      <Header
        cartCount={totalBagCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenTracker={() => handleOpenTracker()}
        onSelectPinkSalt={() => handleSelectCategoryAndScroll('pink-salt')}
        onSelectShop={() => handleSelectCategoryAndScroll('all')}
      />

      <main className="flex-1">
        {/* Section 1: Storefront Hero + Full-width 4-Column Trust Strip */}
        <HeroSection
          onShopNow={() => handleSelectCategoryAndScroll('all')}
          onExplorePinkSalt={() => handleSelectCategoryAndScroll('pink-salt')}
        />

        {/* Section 2: Featured Organic Spices & Pink Salt Collection */}
        <section id="collection" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5E1D9]">
            <div>
              <p className="text-xs font-medium text-[#5C5852]">Small-Batch Pantry</p>
              <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#181715] text-balance">
                Freshly Milled Spices &amp; Khewra Pink Salt
              </h2>
            </div>

            {/* Currency & Search Utility Toolbar */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:flex-none sm:w-60">
                <Search
                  className="w-4 h-4 text-[#5C5852] absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <label htmlFor="catalog-search" className="sr-only">
                  Search spices or pink salt
                </label>
                <input
                  id="catalog-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search haldi, pink salt, masala..."
                  className="w-full h-10 pl-9 pr-3 text-sm rounded-md border border-[#E5E1D9] bg-white text-[#181715] placeholder:text-[#5C5852]/70"
                />
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="currency-select" className="sr-only">
                  Display Currency
                </label>
                <select
                  id="currency-select"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  aria-label="Display currency"
                  className="h-10 px-3 text-xs font-medium rounded-md border border-[#E5E1D9] bg-white text-[#181715] cursor-pointer"
                >
                  {Object.values(CURRENCIES).map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Interactive Category Segmented Filter Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-[#F2F0EC] rounded-lg"
              role="tablist"
              aria-label="Product categories"
            >
              {CATEGORY_TABS.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(tab.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#181715] shadow-sm'
                        : 'text-[#5C5852] hover:text-[#181715]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#5C5852] tabular-nums">
              Showing {filteredProducts.length} of {PRODUCTS.length} items
            </p>
          </div>

          {/* 3-Column Uniform Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="mt-10 py-14 px-6 text-center rounded-lg border border-[#E5E1D9] bg-white">
              <p className="font-display text-2xl font-semibold text-[#181715]">
                No matching spices found
              </p>
              <p className="mt-2 text-sm text-[#5C5852]">
                Try clearing your search term or viewing the full harvest collection.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setSearchQuery('');
                }}
                className="mt-5 px-5 py-2.5 min-h-[42px] rounded-md bg-[#1B4332] hover:bg-[#133124] text-white text-xs font-medium cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  currency={currency}
                  onOpenDetails={(p) => setActiveProduct(p)}
                  onQuickAdd={(p, variantId, grind) => handleAddToCart(p, variantId, 1, grind)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Section 3: Our Craft, Worldwide Shipping Calculator & Verified Reviews */}
        <CraftAndDeliverySection
          currency={currency}
          selectedZoneId={selectedZoneId}
          onSelectZone={setSelectedZoneId}
        />
      </main>

      {/* Section 4: Editorial Footer */}
      <Footer
        onSelectCategory={handleSelectCategoryAndScroll}
        onOpenTracker={() => handleOpenTracker()}
      />

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={activeProduct}
        currency={currency}
        onClose={() => setActiveProduct(null)}
        onAddToCart={(product, variantId, qty, grind) => {
          handleAddToCart(product, variantId, qty, grind);
          setActiveProduct(null);
          setCartOpen(true);
        }}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        currency={currency}
        selectedZoneId={selectedZoneId}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onChangeCurrency={setCurrency}
        onChangeZone={setSelectedZoneId}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        items={cart}
        currency={currency}
        selectedZoneId={selectedZoneId}
        onChangeZone={setSelectedZoneId}
        onClose={() => setCheckoutOpen(false)}
        onOrderCompleted={handleOrderCompleted}
        onOpenTracker={(id) => handleOpenTracker(id)}
      />

      <OrderTrackerModal
        isOpen={trackerOpen}
        initialOrderId={trackedOrderId}
        orders={orders}
        onClose={() => setTrackerOpen(false)}
      />
    </div>
  );
}

export default App;
