export default function Highlight() {
  return (
    <section className="flex items-center gap-10 px-10 py-20">
      <img src="/images/cream.png" className="w-80" alt="cream" />

      <div>
        <h2 className="text-3xl font-bold">Anti-Aging Cream</h2>
        <p className="mt-4 text-gray-600">
          It is a long established fact that a reader will be distracted.
        </p>
        <button className="mt-5 bg-slate-800 text-white px-6 py-3 rounded-lg">
          Read More
        </button>
      </div>
    </section>
  );
}
