export type ProductCategory = 'all' | 'pink-salt' | 'pure-spices' | 'homemade-blends' | 'bundles';

export type CurrencyCode = 'PKR' | 'USD' | 'GBP' | 'AED' | 'EUR';

export type PaymentMethodId = 'card' | 'jazzcash' | 'bank' | 'cod';

export interface ProductVariant {
  id: string;
  label: string;
  weightGrams: number;
  pricePkr: number;
  inStock: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  origin: string;
  harvestMethod: string;
  shelfLife: string;
  ingredients: string;
  image: string;
  imageAlt: string;
  featuredNote?: string;
  variants: ProductVariant[];
  grindOptions?: string[];
}

export interface CartItem {
  key: string;
  productId: string;
  variantId: string;
  grind?: string;
  quantity: number;
}

export interface ShippingZone {
  id: string;
  name: string;
  countriesSummary: string;
  sampleCountries: string[];
  courier: string;
  estimatedDays: string;
  flatFeePkr: number;
  freeOverPkr: number;
  supportsCod: boolean;
  customsNote: string;
}

export interface CustomerAddress {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  zoneId: string;
  city: string;
  postalCode: string;
  streetAddress: string;
  notes: string;
}

export interface PaymentSummary {
  method: PaymentMethodId;
  methodLabel: string;
  reference: string;
  statusLabel: string;
}

export interface OrderItemSnapshot {
  productId: string;
  productName: string;
  variantLabel: string;
  grind?: string;
  quantity: number;
  unitPricePkr: number;
  image: string;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  currency: CurrencyCode;
  items: OrderItemSnapshot[];
  subtotalPkr: number;
  shippingPkr: number;
  totalPkr: number;
  shippingZoneName: string;
  courier: string;
  estimatedDelivery: string;
  customer: CustomerAddress;
  payment: PaymentSummary;
  stageIndex: number; // 0: Confirmed, 1: Stone-Packed, 2: Dispatched, 3: Delivered
}
