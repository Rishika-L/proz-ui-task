export default function Offer() {
  return (
    <section className="flex items-center justify-between px-10 py-20 bg-blue-200">
      <div>
        <h2 className="text-3xl font-bold">Special Offer!</h2>
        <p className="text-lg mt-2">30% Discount</p>
        <button className="mt-5 bg-slate-800 text-white px-6 py-3 rounded-lg">
          Order Now →
        </button>
      </div>

      <img src="/images/offer.png" className="w-80" alt="offer" />
    </section>
  );
}
