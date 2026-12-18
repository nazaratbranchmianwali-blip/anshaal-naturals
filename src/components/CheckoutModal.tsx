import React, { useEffect, useState } from 'react';
import {
  Building2,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Printer,
  Smartphone,
  Truck,
  X,
} from 'lucide-react';
import { formatMoney, PAYMENT_ACCOUNTS, PRODUCTS, SHIPPING_ZONES } from '../data/products';
import type {
  CartItem,
  CurrencyCode,
  CustomerAddress,
  OrderItemSnapshot,
  OrderRecord,
  PaymentMethodId,
} from '../types/store';
import { ResilientImage } from './ResilientImage';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  currency: CurrencyCode;
  selectedZoneId: string;
  onChangeZone: (zoneId: string) => void;
  onClose: () => void;
  onOrderCompleted: (order: OrderRecord) => void;
  onOpenTracker: (orderId: string) => void;
}

const PAYMENT_OPTIONS: Array<{
  id: PaymentMethodId;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}> = [
  {
    id: 'card',
    title: 'Credit / Debit Card',
    subtitle: 'Visa & Mastercard worldwide',
    icon: CreditCard,
  },
  {
    id: 'jazzcash',
    title: 'JazzCash',
    subtitle: 'Instant mobile wallet transfer',
    icon: Smartphone,
  },
  {
    id: 'bank',
    title: 'Bank Account Transfer',
    subtitle: 'Raast, IBFT & International IBAN',
    icon: Building2,
  },
  {
    id: 'cod',
    title: 'Cash on Delivery',
    subtitle: 'Pay at doorstep across Pakistan',
    icon: Truck,
  },
];

function formatCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiry(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }
  return digits;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  items,
  currency,
  selectedZoneId,
  onChangeZone,
  onClose,
  onOrderCompleted,
  onOpenTracker,
}) => {
  const activeZone =
    SHIPPING_ZONES.find((z) => z.id === selectedZoneId) || SHIPPING_ZONES[0];

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('card');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const [customer, setCustomer] = useState<CustomerAddress>({
    fullName: '',
    email: '',
    phone: '',
    country: activeZone.sampleCountries[0],
    zoneId: activeZone.id,
    city: '',
    postalCode: '',
    streetAddress: '',
    notes: '',
  });

  // Payment-specific inputs
  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');

  const [jazzCashPhone, setJazzCashPhone] = useState('');
  const [jazzCashTid, setJazzCashTid] = useState('');

  const [bankSenderName, setBankSenderName] = useState('');
  const [bankReference, setBankReference] = useState('');

  useEffect(() => {
    setCustomer((prev) => ({
      ...prev,
      zoneId: activeZone.id,
      country: activeZone.sampleCountries.includes(prev.country)
        ? prev.country
        : activeZone.sampleCountries[0],
    }));
    if (!activeZone.supportsCod && paymentMethod === 'cod') {
      setPaymentMethod('card');
    }
  }, [activeZone, paymentMethod]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    setConfirmedOrder(null);
    setFormError(null);
    onClose();
  };

  if (!isOpen) return null;

  const resolvedItems: OrderItemSnapshot[] = items
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      const variant = product?.variants.find((v) => v.id === item.variantId);
      if (!product || !variant) return null;
      return {
        productId: product.id,
        productName: product.name,
        variantLabel: variant.label,
        grind: item.grind,
        quantity: item.quantity,
        unitPricePkr: variant.pricePkr,
        image: product.image,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotalPkr = resolvedItems.reduce(
    (sum, item) => sum + item.unitPricePkr * item.quantity,
    0,
  );
  const shippingPkr =
    resolvedItems.length === 0
      ? 0
      : subtotalPkr >= activeZone.freeOverPkr
        ? 0
        : activeZone.flatFeePkr;
  const totalPkr = subtotalPkr + shippingPkr;

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedField(label);
    window.setTimeout(() => setCopiedField(null), 1600);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!customer.fullName.trim() || !customer.phone.trim() || !customer.streetAddress.trim() || !customer.city.trim()) {
      setFormError('Please fill in your full name, phone number, city, and street address.');
      return;
    }

    if (paymentMethod === 'cod' && !activeZone.supportsCod) {
      setFormError('Cash on Delivery is available across Pakistan. Please select Card, Bank Transfer, or JazzCash for international shipping.');
      return;
    }

    let methodLabel = '';
    let reference = '';
    let statusLabel = '';

    if (paymentMethod === 'card') {
      const cleanCard = cardNumber.replace(/\s/g, '');
      if (cleanCard.length < 15 || !cardExpiry.includes('/') || cardCvc.trim().length < 3) {
        setFormError('Please enter valid card details (16-digit card number, MM/YY expiry, and 3-digit CVC).');
        return;
      }
      methodLabel = 'Credit / Debit Card';
      reference = `Card ending •••• ${cleanCard.slice(-4)}`;
      statusLabel = 'Paid';
    } else if (paymentMethod === 'jazzcash') {
      if (jazzCashPhone.replace(/\D/g, '').length < 10) {
        setFormError('Please enter your 11-digit JazzCash mobile number (e.g. 0300-1234567).');
        return;
      }
      methodLabel = 'JazzCash Mobile Account';
      reference = jazzCashTid.trim()
        ? `TID ${jazzCashTid.trim()} (${jazzCashPhone.trim()})`
        : `Account ${jazzCashPhone.trim()}`;
      statusLabel = jazzCashTid.trim() ? 'Transfer Submitted (Verifying)' : 'Awaiting JazzCash Transfer';
    } else if (paymentMethod === 'bank') {
      if (!bankSenderName.trim()) {
        setFormError('Please enter the sender account holder name for bank transfer verification.');
        return;
      }
      methodLabel = 'Bank Account Transfer (IBAN)';
      reference = bankReference.trim()
        ? `Ref ${bankReference.trim()} · ${bankSenderName.trim()}`
        : `Sender: ${bankSenderName.trim()}`;
      statusLabel = 'Awaiting Bank Verification';
    } else {
      methodLabel = 'Cash on Delivery (COD)';
      reference = `Collect ${formatMoney(totalPkr, currency)} at delivery`;
      statusLabel = 'Payable on Delivery';
    }

    const orderNum = Math.floor(1000 + Math.random() * 8999);
    const order: OrderRecord = {
      id: `AN-2026-${orderNum}`,
      createdAt: new Date().toISOString(),
      currency,
      items: resolvedItems,
      subtotalPkr,
      shippingPkr,
      totalPkr,
      shippingZoneName: activeZone.name,
      courier: activeZone.courier,
      estimatedDelivery: activeZone.estimatedDays,
      customer: { ...customer },
      payment: {
        method: paymentMethod,
        methodLabel,
        reference,
        statusLabel,
      },
      stageIndex: 0,
    };

    setConfirmedOrder(order);
    onOrderCompleted(order);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#181715]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-heading"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#FAFAF8] rounded-xl border border-[#E5E1D9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 px-6 py-4 bg-white border-b border-[#E5E1D9] flex items-center justify-between gap-4">
          <div>
            <h2 id="checkout-heading" className="font-display text-2xl font-semibold text-[#181715]">
              {confirmedOrder ? 'Order Confirmed' : 'Secure Checkout'}
            </h2>
            <p className="text-xs text-[#5C5852]">
              ANSHAAL NATURALS · Organic Spices &amp; Himalayan Pink Salt
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close checkout"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#E5E1D9] text-[#181715] hover:bg-[#F2F0EC] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Post-Order Confirmation Receipt */}
        {confirmedOrder ? (
          <div className="p-6 sm:p-10 printable-receipt">
            <div className="max-w-2xl mx-auto">
              <div className="flex items-start gap-4 pb-6 border-b border-[#E5E1D9]">
                <CheckCircle2 className="w-8 h-8 text-[#1B4332] shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#1B4332]">
                    Confirmed — Preparing Small-Batch Packing
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-semibold text-[#181715]">
                    Thank you, {confirmedOrder.customer.fullName}.
                  </h3>
                  <p className="mt-2 text-sm text-[#5C5852]">
                    Order{' '}
                    <span className="font-mono font-medium text-[#181715]">
                      #{confirmedOrder.id}
                    </span>{' '}
                    has been recorded. Estimated delivery via {confirmedOrder.courier} is{' '}
                    <strong className="font-semibold text-[#181715]">
                      {confirmedOrder.estimatedDelivery}
                    </strong>
                    .
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-b border-[#E5E1D9] text-sm">
                <div>
                  <p className="text-xs font-semibold text-[#181715] mb-1.5">Shipping Address</p>
                  <p className="text-[#181715]">{confirmedOrder.customer.fullName}</p>
                  <p className="text-[#5C5852]">{confirmedOrder.customer.streetAddress}</p>
                  <p className="text-[#5C5852]">
                    {confirmedOrder.customer.city}
                    {confirmedOrder.customer.postalCode
                      ? `, ${confirmedOrder.customer.postalCode}`
                      : ''}
                  </p>
                  <p className="text-[#5C5852]">
                    {confirmedOrder.customer.country} ({confirmedOrder.shippingZoneName})
                  </p>
                  <p className="text-[#5C5852] mt-1">{confirmedOrder.customer.phone}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#181715] mb-1.5">Payment Method</p>
                  <p className="text-[#181715] font-medium">{confirmedOrder.payment.methodLabel}</p>
                  <p className="text-[#5C5852] font-mono text-xs mt-1">
                    {confirmedOrder.payment.reference}
                  </p>
                  <p className="mt-2 text-xs font-medium text-[#1B4332]">
                    Status: {confirmedOrder.payment.statusLabel}
                  </p>
                </div>
              </div>

              <div className="py-6 border-b border-[#E5E1D9]">
                <p className="text-xs font-semibold text-[#181715] mb-3">Itemized Receipt</p>
                <ul className="space-y-3 text-sm">
                  {confirmedOrder.items.map((item, idx) => (
                    <li key={`${item.productId}-${idx}`} className="flex justify-between gap-4">
                      <div>
                        <span className="font-medium text-[#181715]">{item.productName}</span>
                        <span className="text-[#5C5852]">
                          {' '}
                          · {item.variantLabel}
                          {item.grind ? ` (${item.grind})` : ''} × {item.quantity}
                        </span>
                      </div>
                      <span className="tabular-nums font-medium text-[#181715] shrink-0">
                        {formatMoney(item.unitPricePkr * item.quantity, confirmedOrder.currency)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-[#E5E1D9] space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#5C5852]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">
                      {formatMoney(confirmedOrder.subtotalPkr, confirmedOrder.currency)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#5C5852]">
                    <span>Shipping ({confirmedOrder.shippingZoneName})</span>
                    <span className="tabular-nums">
                      {confirmedOrder.shippingPkr === 0
                        ? 'Free'
                        : formatMoney(confirmedOrder.shippingPkr, confirmedOrder.currency)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 text-base font-semibold text-[#181715]">
                    <span>Total Amount</span>
                    <span className="tabular-nums">
                      {formatMoney(confirmedOrder.totalPkr, confirmedOrder.currency)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const id = confirmedOrder.id;
                    handleClose();
                    onOpenTracker(id);
                  }}
                  className="px-5 py-2.5 min-h-[44px] rounded-md bg-[#1B4332] hover:bg-[#133124] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Track This Order
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-md border border-[#E5E1D9] bg-white hover:bg-[#F2F0EC] text-[#181715] text-sm font-medium transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>Print Receipt</span>
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2.5 min-h-[44px] text-sm font-medium text-[#5C5852] hover:text-[#181715] cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Active Checkout Form */
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Shipping Details + Payment Method */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-8 border-b lg:border-b-0 lg:border-r border-[#E5E1D9]">
              {formError && (
                <div
                  role="alert"
                  className="p-4 rounded-md bg-[#9E473B]/10 border border-[#9E473B]/30 text-sm text-[#7D3127]"
                >
                  <strong>Action needed:</strong> {formError}
                </div>
              )}

              {/* 1. Worldwide Shipping Destination & Contact */}
              <section>
                <h3 className="font-display text-2xl font-semibold text-[#181715]">
                  01. Delivery Details
                </h3>
                <p className="mt-1 text-xs text-[#5C5852]">
                  We deliver across Pakistan and worldwide via DHL Express &amp; local express couriers.
                </p>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="co-zone" className="block text-xs font-medium text-[#181715] mb-1.5">
                      Delivery Region (Worldwide)
                    </label>
                    <select
                      id="co-zone"
                      value={selectedZoneId}
                      onChange={(e) => onChangeZone(e.target.value)}
                      className="w-full h-11 px-3 text-sm rounded-md border border-[#E5E1D9] bg-white text-[#181715]"
                    >
                      {SHIPPING_ZONES.map((z) => (
                        <option key={z.id} value={z.id}>
                          {z.name} — {z.estimatedDays} (
                          {formatMoney(z.flatFeePkr, currency)} flat · Free over{' '}
                          {formatMoney(z.freeOverPkr, currency)})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="co-name" className="block text-xs font-medium text-[#181715] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="co-name"
                      type="text"
                      required
                      value={customer.fullName}
                      onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                      placeholder="e.g. Ayesha Khan"
                      className="w-full h-11 px-3 text-sm rounded-md border border-[#E5E1D9] bg-white text-[#181715]"
                    />
                  </div>

                  <div>
                    <label htmlFor="co-phone" className="block text-xs font-medium text-[#181715] mb-1.5">
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      id="co-phone"
                      type="tel"
                      required
                      value={customer.phone}
                      onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                      placeholder={activeZone.id === 'pakistan' ? '0300-1234567' : '+44 7700 900123'}
                      className="w-full h-11 px-3 text-sm rounded-md border border-[#E5E1D9] bg-white text-[#181715]"
                    />
                  </div>

                  <div>
                    <label htmlFor="co-email" className="block text-xs font-medium text-[#181715] mb-1.5">
                      Email Address (for receipt)
                    </label>
                    <input
                      id="co-email"
                      type="email"
                      value={customer.email}
                      onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full h-11 px-3 text-sm rounded-md border border-[#E5E1D9] bg-white text-[#181715]"
                    />
                  </div>

                  <div>
                    <label htmlFor="co-country" className="block text-xs font-medium text-[#181715] mb-1.5">
                      Country *
                    </label>
                    <input
                      id="co-country"
                      type="text"
                      required
                      value={customer.country}
                      onChange={(e) => setCustomer({ ...customer, country: e.target.value })}
                      placeholder="Country name"
                      className="w-full h-11 px-3 text-sm rounded-md border border-[#E5E1D9] bg-white text-[#181715]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="co-address" className="block text-xs font-medium text-[#181715] mb-1.5">
                      Complete Street Address *
                    </label>
                    <input
                      id="co-address"
                      type="text"
                      required
                      value={customer.streetAddress}
                      onChange={(e) => setCustomer({ ...customer, streetAddress: e.target.value })}
                      placeholder="House / Flat number, Street, Area or Sector"
                      className="w-full h-11 px-3 text-sm rounded-md border border-[#E5E1D9] bg-white text-[#181715]"
                    />
                  </div>

                  <div>
                    <label htmlFor="co-city" className="block text-xs font-medium text-[#181715] mb-1.5">
                      City *
                    </label>
                    <input
                      id="co-city"
                      type="text"
                      required
                      value={customer.city}
                      onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                      placeholder={activeZone.id === 'pakistan' ? 'Lahore / Islamabad / Karachi' : 'London / Dubai / Toronto'}
                      className="w-full h-11 px-3 text-sm rounded-md border border-[#E5E1D9] bg-white text-[#181715]"
                    />
                  </div>

                  <div>
                    <label htmlFor="co-postal" className="block text-xs font-medium text-[#181715] mb-1.5">
                      Postal / ZIP Code
                    </label>
                    <input
                      id="co-postal"
                      type="text"
                      value={customer.postalCode}
                      onChange={(e) => setCustomer({ ...customer, postalCode: e.target.value })}
                      placeholder="e.g. 54000 or SW1A 1AA"
                      className="w-full h-11 px-3 text-sm rounded-md border border-[#E5E1D9] bg-white text-[#181715]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="co-notes" className="block text-xs font-medium text-[#181715] mb-1.5">
                      Delivery Instructions (Optional)
                    </label>
                    <input
                      id="co-notes"
                      type="text"
                      value={customer.notes}
                      onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                      placeholder="Preferred call time, gift note, or gate landmark"
                      className="w-full h-11 px-3 text-sm rounded-md border border-[#E5E1D9] bg-white text-[#181715]"
                    />
                  </div>
                </div>
              </section>

              {/* 2. Payment Method Selector */}
              <section className="pt-6 border-t border-[#E5E1D9]">
                <h3 className="font-display text-2xl font-semibold text-[#181715]">
                  02. Payment Method
                </h3>
                <p className="mt-1 text-xs text-[#5C5852]">
                  Choose Card, JazzCash, Direct Bank Account Transfer, or Cash on Delivery.
                </p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Payment method">
                  {PAYMENT_OPTIONS.map((option) => {
                    const Icon = option.icon;
                    const active = paymentMethod === option.id;
                    const disabledCod = option.id === 'cod' && !activeZone.supportsCod;

                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => {
                          if (!disabledCod) {
                            setPaymentMethod(option.id);
                            setFormError(null);
                          }
                        }}
                        className={`text-left p-4 rounded-lg border transition-colors flex items-start gap-3 ${
                          disabledCod
                            ? 'border-[#E5E1D9] bg-[#F2F0EC]/60 opacity-60 cursor-not-allowed'
                            : active
                              ? 'border-[#1B4332] bg-[#1B4332]/[0.05] cursor-pointer'
                              : 'border-[#E5E1D9] bg-white hover:border-[#181715]/40 cursor-pointer'
                        }`}
                      >
                        <Icon
                          className={`w-5 h-5 mt-0.5 shrink-0 ${
                            active ? 'text-[#1B4332]' : 'text-[#5C5852]'
                          }`}
                          strokeWidth={1.75}
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#181715]">{option.title}</p>
                          <p className="text-xs text-[#5C5852] mt-0.5">
                            {disabledCod ? 'Pakistan domestic orders only' : option.subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Method-Specific Form Details */}
                <div className="mt-5 p-5 rounded-lg bg-white border border-[#E5E1D9]">
                  {paymentMethod === 'card' && (
                    <div className="space-y-4">
                      <p className="text-xs font-medium text-[#181715]">
                        Visa / Mastercard Checkout (Accepted Worldwide)
                      </p>
                      <div>
                        <label htmlFor="card-name" className="block text-xs text-[#5C5852] mb-1">
                          Name on Card
                        </label>
                        <input
                          id="card-name"
                          type="text"
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          placeholder="Full name as printed on card"
                          className="w-full h-10 px-3 text-sm rounded-md border border-[#E5E1D9] bg-[#FAFAF8]"
                        />
                      </div>
                      <div>
                        <label htmlFor="card-number" className="block text-xs text-[#5C5852] mb-1">
                          Card Number
                        </label>
                        <input
                          id="card-number"
                          type="text"
                          inputMode="numeric"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                          placeholder="4242 4242 4242 4242"
                          className="w-full h-10 px-3 text-sm font-mono rounded-md border border-[#E5E1D9] bg-[#FAFAF8]"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="card-exp" className="block text-xs text-[#5C5852] mb-1">
                            Expiry (MM/YY)
                          </label>
                          <input
                            id="card-exp"
                            type="text"
                            inputMode="numeric"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                            placeholder="08/29"
                            className="w-full h-10 px-3 text-sm font-mono rounded-md border border-[#E5E1D9] bg-[#FAFAF8]"
                          />
                        </div>
                        <div>
                          <label htmlFor="card-cvc" className="block text-xs text-[#5C5852] mb-1">
                            CVC / CVV
                          </label>
                          <input
                            id="card-cvc"
                            type="password"
                            inputMode="numeric"
                            maxLength={4}
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                            placeholder="123"
                            className="w-full h-10 px-3 text-sm font-mono rounded-md border border-[#E5E1D9] bg-[#FAFAF8]"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'jazzcash' && (
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5E1D9]">
                        <div className="space-y-1 text-xs">
                          <p className="font-semibold text-[#181715]">
                            Official JazzCash Merchant Account
                          </p>
                          <p className="text-[#5C5852]">
                            Account Title:{' '}
                            <strong className="text-[#181715]">
                              {PAYMENT_ACCOUNTS.jazzcash.accountTitle}
                            </strong>
                          </p>
                          <p className="text-[#5C5852]">
                            JazzCash Number:{' '}
                            <span className="font-mono font-medium text-[#181715]">
                              {PAYMENT_ACCOUNTS.jazzcash.mobileNumber}
                            </span>{' '}
                            · Till ID:{' '}
                            <span className="font-mono text-[#181715]">
                              {PAYMENT_ACCOUNTS.jazzcash.tillId}
                            </span>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy('jazzcash', PAYMENT_ACCOUNTS.jazzcash.mobileNumber)
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#E5E1D9] text-xs font-medium text-[#181715] hover:bg-[#F2F0EC] shrink-0 cursor-pointer"
                        >
                          {copiedField === 'jazzcash' ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copy No.</span>
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-xs text-[#5C5852] leading-relaxed">
                        {PAYMENT_ACCOUNTS.jazzcash.instructions}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="jc-phone" className="block text-xs text-[#5C5852] mb-1">
                            Your JazzCash Mobile Number *
                          </label>
                          <input
                            id="jc-phone"
                            type="tel"
                            value={jazzCashPhone}
                            onChange={(e) => setJazzCashPhone(e.target.value)}
                            placeholder="0300-XXXXXXX"
                            className="w-full h-10 px-3 text-sm font-mono rounded-md border border-[#E5E1D9] bg-[#FAFAF8]"
                          />
                        </div>
                        <div>
                          <label htmlFor="jc-tid" className="block text-xs text-[#5C5852] mb-1">
                            Transaction ID / TID (if already sent)
                          </label>
                          <input
                            id="jc-tid"
                            type="text"
                            value={jazzCashTid}
                            onChange={(e) => setJazzCashTid(e.target.value)}
                            placeholder="e.g. 0948271635"
                            className="w-full h-10 px-3 text-sm font-mono rounded-md border border-[#E5E1D9] bg-[#FAFAF8]"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'bank' && (
                    <div className="space-y-4">
                      <div className="space-y-2 pb-4 border-b border-[#E5E1D9] text-xs">
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-semibold text-[#181715]">
                            {PAYMENT_ACCOUNTS.bank.bankName}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy('iban', PAYMENT_ACCOUNTS.bank.iban)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#E5E1D9] text-xs font-medium text-[#181715] hover:bg-[#F2F0EC] shrink-0 cursor-pointer"
                          >
                            {copiedField === 'iban' ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                                <span>IBAN Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Copy IBAN</span>
                              </>
                            )}
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[#5C5852]">
                          <p>
                            Title:{' '}
                            <strong className="text-[#181715]">
                              {PAYMENT_ACCOUNTS.bank.accountTitle}
                            </strong>
                          </p>
                          <p>
                            Account No:{' '}
                            <span className="font-mono text-[#181715]">
                              {PAYMENT_ACCOUNTS.bank.accountNumber}
                            </span>
                          </p>
                          <p className="sm:col-span-2">
                            IBAN:{' '}
                            <span className="font-mono font-medium text-[#181715]">
                              {PAYMENT_ACCOUNTS.bank.iban}
                            </span>
                          </p>
                          <p className="sm:col-span-2">
                            SWIFT / BIC (Worldwide Wire):{' '}
                            <span className="font-mono text-[#181715]">
                              {PAYMENT_ACCOUNTS.bank.swiftCode}
                            </span>
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-[#5C5852] leading-relaxed">
                        {PAYMENT_ACCOUNTS.bank.instructions}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="bank-sender" className="block text-xs text-[#5C5852] mb-1">
                            Sender Account Name *
                          </label>
                          <input
                            id="bank-sender"
                            type="text"
                            value={bankSenderName}
                            onChange={(e) => setBankSenderName(e.target.value)}
                            placeholder="Name on sending bank account"
                            className="w-full h-10 px-3 text-sm rounded-md border border-[#E5E1D9] bg-[#FAFAF8]"
                          />
                        </div>
                        <div>
                          <label htmlFor="bank-ref" className="block text-xs text-[#5C5852] mb-1">
                            Transfer Reference / Receipt No.
                          </label>
                          <input
                            id="bank-ref"
                            type="text"
                            value={bankReference}
                            onChange={(e) => setBankReference(e.target.value)}
                            placeholder="Optional Raast / Wire reference"
                            className="w-full h-10 px-3 text-sm font-mono rounded-md border border-[#E5E1D9] bg-[#FAFAF8]"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'cod' && (
                    <div className="space-y-2.5 text-sm">
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-semibold text-[#181715]">
                          Cash Payable at Doorstep
                        </span>
                        <span className="font-semibold text-[#1B4332] tabular-nums">
                          {formatMoney(totalPkr, currency)}
                        </span>
                      </div>
                      <p className="text-xs text-[#5C5852] leading-relaxed">
                        Pay in cash directly to our TCS / Leopards courier when your freshly packed
                        spices arrive. Free delivery across Pakistan applies on orders above{' '}
                        <span className="tabular-nums font-medium text-[#181715]">
                          {formatMoney(activeZone.freeOverPkr, currency)}
                        </span>
                        . Please ensure your mobile number and street address above are complete for
                        quick phone confirmation.
                      </p>
                    </div>
                  )}
                </div>
              </section>
            </div>

            {/* Right Column: Sticky Order Summary */}
            <div className="lg:col-span-5 p-6 sm:p-8 bg-[#F2F0EC]/55 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#181715]">
                  Order Summary
                </h3>

                <ul className="mt-5 divide-y divide-[#E5E1D9]">
                  {resolvedItems.map((item, idx) => (
                    <li key={`${item.productId}-${idx}`} className="py-3 first:pt-0 flex items-center gap-3">
                      <div className="w-14 h-14 rounded overflow-hidden border border-[#E5E1D9] bg-white shrink-0">
                        <ResilientImage
                          src={item.image}
                          alt={item.productName}
                          title={item.productName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[#181715] truncate">
                          {item.productName}
                        </p>
                        <p className="text-xs text-[#5C5852]">
                          {item.variantLabel}
                          {item.grind ? ` · ${item.grind}` : ''} × {item.quantity}
                        </p>
                      </div>
                      <span className="text-sm font-medium text-[#181715] tabular-nums shrink-0">
                        {formatMoney(item.unitPricePkr * item.quantity, currency)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-[#E5E1D9] space-y-2 text-sm">
                  <div className="flex justify-between text-[#5C5852]">
                    <span>Subtotal</span>
                    <span className="tabular-nums text-[#181715]">
                      {formatMoney(subtotalPkr, currency)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#5C5852]">
                    <span>Shipping ({activeZone.name})</span>
                    <span className="tabular-nums text-[#181715]">
                      {shippingPkr === 0 ? 'Free' : formatMoney(shippingPkr, currency)}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-[#5C5852]">
                    <span>Courier &amp; ETA</span>
                    <span>
                      {activeZone.courier} · {activeZone.estimatedDays}
                    </span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-[#E5E1D9] text-lg font-semibold text-[#181715]">
                    <span>Total Payable</span>
                    <span className="tabular-nums">{formatMoney(totalPkr, currency)}</span>
                  </div>
                  {currency !== 'PKR' && (
                    <p className="text-right text-[11px] text-[#5C5852] tabular-nums">
                      Equivalent to {formatMoney(totalPkr, 'PKR')}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <button
                  type="submit"
                  disabled={resolvedItems.length === 0}
                  className="w-full py-3.5 px-6 min-h-[48px] rounded-md bg-[#1B4332] hover:bg-[#133124] disabled:opacity-50 text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Place Order · {formatMoney(totalPkr, currency)}
                </button>
                <p className="text-xs text-center text-[#5C5852]">
                  Freshly packed on order confirmation · Instant Order ID &amp; receipt generated.
                </p>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
