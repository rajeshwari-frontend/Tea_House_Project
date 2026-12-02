export default function MenuItemCard({ item, isOrdered, onOrder }) {
  return (
    <article className="flex min-h-24 items-center justify-between gap-4 rounded-xl border border-white/10 bg-tea-panel p-5 transition hover:-translate-y-0.5 hover:border-tea-orange/50 hover:bg-[#1d1e19] sm:p-6">
      <div>
        <h3 className="font-serif text-xl text-[#fff8ee]">{item.name}</h3>
        <p className="mt-1 text-sm text-[#bdb4a7]">Freshly brewed to order</p>
      </div>
      <div className="flex shrink-0 items-center gap-4 sm:gap-6">
        <p className="font-semibold text-tea-orange-light">₹{item.price}</p>
        <button
          type="button"
          onClick={() => onOrder(item.id)}
          disabled={isOrdered}
          className="rounded-lg border border-tea-orange/60 px-4 py-2 text-sm font-semibold text-tea-orange-light transition hover:bg-tea-orange hover:text-[#17140f] disabled:border-emerald-700/60 disabled:bg-emerald-900/30 disabled:text-emerald-200"
        >
          {isOrdered ? "Added" : "Order"}
        </button>
      </div>
    </article>
  );
}
