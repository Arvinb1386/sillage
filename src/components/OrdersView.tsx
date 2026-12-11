import { COMPLIMENTARY_SAMPLES } from '../data/fragrances';
import { UI_COPY } from '../data/i18n';
import type { Language, Order } from '../types/store';

interface OrdersViewProps {
  lang: Language;
  orders: Order[];
  onBackToStore: () => void;
}

export function OrdersView({ lang, orders, onBackToStore }: OrdersViewProps) {
  const copy = UI_COPY[lang];

  return (
    <section className="max-w-[960px] mx-auto px-5 md:px-8 pt-8 md:pt-12 pb-28 min-h-[70vh]">
      <div className="flex items-baseline justify-between pb-6 mb-8 border-b border-black/[0.08]">
        <h1 className="text-2xl md:text-3xl font-semibold text-[#151413]">
          {copy.ordersTitle}
        </h1>
        <span className="text-sm text-[#6B655E] tabular-nums">{orders.length}</span>
      </div>

      {orders.length === 0 ? (
        <div className="py-16 px-6 text-center rounded-3xl bg-[#FAF8F5] border border-black/[0.06]">
          <h2 className="text-lg font-semibold text-[#151413] mb-2">
            {copy.ordersEmptyTitle}
          </h2>
          <p className="text-sm text-[#6B655E] max-w-md mx-auto mb-7 leading-relaxed">
            {copy.ordersEmptyBody}
          </p>
          <button
            type="button"
            onClick={onBackToStore}
            className="px-7 py-3 rounded-full bg-[#151413] text-[#FAF8F5] text-sm font-medium hover:bg-[#2C2926] transition-colors"
          >
            {copy.continueBrowsing}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => {
            const sample = COMPLIMENTARY_SAMPLES.find((s) => s.id === order.complimentarySample);
            const formattedDate = new Intl.DateTimeFormat(lang === 'fa' ? 'fa-IR' : 'en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            }).format(new Date(order.createdAt));

            return (
              <article
                key={order.id}
                className="p-6 rounded-3xl bg-[#FAF8F5] border border-black/[0.06] space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black/[0.06]">
                  <div>
                    <p
                      className="font-display-condensed text-base font-semibold tracking-wider text-[#151413]"
                      dir="ltr"
                    >
                      #{order.id}
                    </p>
                    <p className="text-xs text-[#6B655E] mt-0.5">
                      {formattedDate} · {order.customer.city}
                    </p>
                  </div>

                  <div className="text-end">
                    <p className="text-xs font-medium text-[#3C6E47]">{copy.statusConfirmed}</p>
                    <p
                      className="text-base font-semibold text-[#151413] tabular-nums mt-0.5"
                      dir="ltr"
                    >
                      ${order.total}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {order.items.map((item) => (
                    <div
                      key={`${order.id}-${item.fragranceId}-${item.volumeMl}`}
                      className="flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className="w-12 h-12 rounded-full overflow-hidden shrink-0"
                          style={{ backgroundColor: item.backdropColor }}
                        >
                          <img
                            src={item.image}
                            alt={`${item.brand} ${item.name[lang]}`}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#151413] truncate">
                            {item.brand} — {item.name[lang]}
                          </p>
                          <p className="text-xs text-[#6B655E] tabular-nums" dir="ltr">
                            {item.volumeMl} ml × {item.quantity}
                          </p>
                        </div>
                      </div>
                      <p className="text-sm font-medium text-[#151413] tabular-nums" dir="ltr">
                        ${item.unitPrice * item.quantity}
                      </p>
                    </div>
                  ))}
                </div>

                {sample && (
                  <p className="pt-3 border-t border-black/[0.06] text-xs text-[#6B655E]">
                    {copy.sampleLabel}: <span className="text-[#151413]">{sample.label[lang]}</span>
                  </p>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
