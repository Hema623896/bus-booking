import { useMemo, useState } from "react";
import Container from "./Container";
import { cities } from "../data/cities";
import { buses } from "../data/busData";
import { FaExchangeAlt } from "react-icons/fa";

export default function HeroSearch() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);

  const swapCities = () => {
    setFrom(to);
    setTo(from);
  };

  const handleSearch = () => {
    setSearched(true);
    const filtered = buses.filter((bus) => bus.from === from && bus.to === to);
    setResults(filtered);
  };

  const todayISO = useMemo(() => new Date().toISOString().slice(0, 10), []);

  return (
    <section className="relative overflow-hidden">
      {/* ✅ Background image + overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-slate-50" />

      <Container className="relative py-12 md:py-16">
        {/* ✅ Hero title */}
        <div className="mb-6 max-w-2xl text-white">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Book buses with a premium experience 🚍
          </h1>
          <p className="mt-3 text-white/80">
            Search routes, compare bus types, choose seats and travel confidently.
          </p>
        </div>

        {/* ✅ Search card */}
        <div className="rounded-2xl border border-white/20 bg-white/90 backdrop-blur shadow-xl">
          <div className="px-5 py-5 md:px-6 md:py-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4">
              Search Buses
            </h2>

            {/* ✅ ONE HORIZONTAL ROW */}
            <div className="grid gap-3 items-end md:grid-cols-[1.2fr_auto_1.2fr_1fr_auto]">
              {/* FROM */}
              <div className="w-full">
                <label className="text-xs font-semibold text-slate-600">
                  From
                </label>
                <select
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-slate-400"
                >
                  <option value="">Select From</option>
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

             
              <div className="flex justify-center">
              <button onClick={swapCities}
                 className="bg-red-500 p-3 rounded-full shadow hover:bg-red-600"
  >
                   <FaExchangeAlt className="text-white text-lg" />
  </button>
</div>

              {/* TO */}
              <div className="w-full">
                <label className="text-xs font-semibold text-slate-600">
                  To
                </label>
                <select
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-slate-400"
                >
                  <option value="">Select To</option>
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {/* DATE */}
              <div className="w-full">
                <label className="text-xs font-semibold text-slate-600">
                  Date
                </label>
                <input
                  type="date"
                  value={date}
                  min={todayISO}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-slate-400"
                />
              </div>

             
  onClick={handleSearch}
  className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-semibold"

  Search Buses
</button>
            </div>

            {/* Helper line */}
            <p className="mt-4 text-xs text-slate-600">
              Tip: Try <span className="font-semibold">Chennai → Coimbatore</span>
            </p>
          </div>
        </div>

        {/* ✅ Results section */}
        <div className="mt-8">
          {searched && results.length === 0 && (
            <p className="text-slate-700">No buses found</p>
          )}

          {results.length > 0 && (
            <div className="space-y-4">
              {results.map((bus) => (
                <div
                  key={bus.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {bus.type}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {bus.from} → {bus.to}
                    </p>
                    <p className="mt-1 text-sm text-slate-700">
                      {bus.departure} - {bus.arrival}{" "}
                      <span className="text-slate-500">({bus.duration})</span>
                    </p>
                    <p className="mt-2 text-sm text-slate-600">
                      ⭐ {bus.rating} • Seats left: {bus.seatsLeft}
                    </p>
                  </div>

                  <div className="md:text-right">
                    <p className="text-2xl font-extrabold text-slate-900">
                      ₹{bus.price}
                    </p>
                    <button className="mt-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">
                      View Seats
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Container>

      {/* Soft bottom spacing */}
      <div className="h-8 bg-slate-50" />
    </section>
  );
}