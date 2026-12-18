import React, { useEffect, useState } from 'react';
import { Check, Package, Search, X } from 'lucide-react';
import { formatMoney } from '../data/products';
import type { OrderRecord } from '../types/store';

interface OrderTrackerModalProps {
  isOpen: boolean;
  initialOrderId?: string;
  orders: OrderRecord[];
  onClose: () => void;
}

const STAGES = [
  'Order Confirmed',
  'Small-Batch Packed',
  'Dispatched with Courier',
  'Delivered',
];

export const OrderTrackerModal: React.FC<OrderTrackerModalProps> = ({
  isOpen,
  initialOrderId,
  orders,
  onClose,
}) => {
  const [query, setQuery] = useState(initialOrderId || '');
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (initialOrderId) {
      setQuery(initialOrderId);
      const found = orders.find(
        (o) => o.id.toLowerCase() === initialOrderId.trim().toLowerCase(),
      );
      setSelectedOrder(found || null);
      setNotFound(!found);
    } else if (orders.length > 0 && !selectedOrder) {
      setSelectedOrder(orders[0]);
      setQuery(orders[0].id);
      setNotFound(false);
    }
  }, [isOpen, initialOrderId, orders]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim().replace(/^#/, '').toLowerCase();
    const match = orders.find((o) => o.id.toLowerCase() === cleaned);
    if (match) {
      setSelectedOrder(match);
      setNotFound(false);
    } else {
      setSelectedOrder(null);
      setNotFound(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#181715]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tracker-heading"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FAFAF8] rounded-xl border border-[#E5E1D9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-white border-b border-[#E5E1D9] flex items-center justify-between gap-4">
          <div>
            <h2 id="tracker-heading" className="font-display text-2xl font-semibold text-[#181715]">
              Track Your Order
            </h2>
            <p className="text-xs text-[#5C5852]">
              Check domestic Pakistan or international DHL dispatch status
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order tracker"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#E5E1D9] text-[#181715] hover:bg-[#F2F0EC] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2.5">
            <label htmlFor="order-id-search" className="sr-only">
              Order ID
            </label>
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#5C5852] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="order-id-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter Order ID (e.g. AN-2026-1048)"
                className="w-full h-11 pl-10 pr-3 text-sm font-mono rounded-md border border-[#E5E1D9] bg-white text-[#181715]"
              />
            </div>
            <button
              type="submit"
              className="px-5 h-11 rounded-md bg-[#1B4332] hover:bg-[#133124] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Find Order
            </button>
          </form>

          {/* Saved recent orders quick-select */}
          {orders.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5852]">
              <span>Recent orders:</span>
              {orders.slice(0, 4).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => {
                    setQuery(o.id);
                    setSelectedOrder(o);
                    setNotFound(false);
                  }}
                  className={`font-mono px-2.5 py-1 rounded border transition-colors cursor-pointer ${
                    selectedOrder?.id === o.id
                      ? 'border-[#1B4332] bg-[#1B4332]/10 text-[#1B4332] font-medium'
                      : 'border-[#E5E1D9] bg-white text-[#181715] hover:border-[#1B4332]'
                  }`}
                >
                  #{o.id}
                </button>
              ))}
            </div>
          )}

          {notFound && (
            <div className="p-4 rounded-lg border border-[#E5E1D9] bg-white text-sm text-[#5C5852]">
              No order found matching <span className="font-mono text-[#181715]">{query}</span>.
              Please check the Order ID from your receipt, or try sample order{' '}
              <button
                type="button"
                onClick={() => {
                  const sample = orders[orders.length - 1];
                  if (sample) {
                    setQuery(sample.id);
                    setSelectedOrder(sample);
                    setNotFound(false);
                  }
                }}
                className="font-mono text-[#1B4332] underline cursor-pointer"
              >
                AN-2026-1048
              </button>
              .
            </div>
          )}

          {selectedOrder && (
            <div className="bg-white rounded-lg border border-[#E5E1D9] p-5 sm:p-6 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#E5E1D9]">
                <div>
                  <p className="text-xs text-[#5C5852]">Order Reference</p>
                  <p className="font-mono text-lg font-medium text-[#181715]">
                    #{selectedOrder.id}
                  </p>
                  <p className="mt-1 text-xs text-[#5C5852]">
                    {selectedOrder.customer.fullName} · {selectedOrder.customer.city},{' '}
                    {selectedOrder.customer.country}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs font-medium text-[#1B4332]">
                    {STAGES[selectedOrder.stageIndex] || STAGES[0]}
                  </p>
                  <p className="text-xs text-[#5C5852] mt-0.5">
                    {selectedOrder.courier} · ETA {selectedOrder.estimatedDelivery}
                  </p>
                </div>
              </div>

              {/* Milestone Progress */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {STAGES.map((label, idx) => {
                  const completed = idx <= selectedOrder.stageIndex;
                  return (
                    <div
                      key={label}
                      className={`p-3 rounded-md border ${
                        completed
                          ? 'border-[#1B4332]/40 bg-[#1B4332]/[0.05]'
                          : 'border-[#E5E1D9] bg-[#FAFAF8]'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        {completed ? (
                          <Check className="w-3.5 h-3.5 text-[#1B4332] shrink-0" aria-hidden="true" />
                        ) : (
                          <Package className="w-3.5 h-3.5 text-[#5C5852]/60 shrink-0" aria-hidden="true" />
                        )}
                        <span className="text-[11px] tabular-nums text-[#5C5852]">
                          Step 0{idx + 1}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-xs font-medium ${
                          completed ? 'text-[#181715]' : 'text-[#5C5852]'
                        }`}
                      >
                        {label}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Items & Payment */}
              <div className="pt-4 border-t border-[#E5E1D9] space-y-2 text-xs">
                {selectedOrder.items.map((item, idx) => (
                  <div key={`${item.productId}-${idx}`} className="flex justify-between gap-4">
                    <span className="text-[#181715]">
                      {item.productName} ({item.variantLabel}
                      {item.grind ? `, ${item.grind}` : ''}) × {item.quantity}
                    </span>
                    <span className="tabular-nums text-[#181715]">
                      {formatMoney(item.unitPricePkr * item.quantity, selectedOrder.currency)}
                    </span>
                  </div>
                ))}
                <div className="pt-3 mt-2 border-t border-[#E5E1D9] flex flex-wrap justify-between gap-2 text-sm font-semibold text-[#181715]">
                  <span>
                    {selectedOrder.payment.methodLabel} ({selectedOrder.payment.statusLabel})
                  </span>
                  <span className="tabular-nums">
                    Total {formatMoney(selectedOrder.totalPkr, selectedOrder.currency)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
