import React, { useState, useEffect } from "react";
import {
  Home,
  MapPin,
  DollarSign,
  TrendingUp,
  Calendar,
  Key,
  Trash2,
  Edit2,
  Eye,
  Zap,
  Tag,
  Clock,
  BarChart,
  Filter,
  ChevronsUpDown,
  Wallet,
} from "lucide-react";

/* --------------------------
   Mock Data
   -------------------------- */
const mockProperties = [
  {
    id: 1,
    title: "Luxury Sky Villa",
    location: "Mumbai, Maharashtra",
    price: 55000000,
    type: "Apartment",
    status: "Owned",
    date: "2020-03-15",
    currentValue: 62000000,
    yoyGain: 0.127,
    rentalIncome: 180000,
    priceDisplay: "₹ 5.5 Cr",
    currentValueDisplay: "₹ 6.2 Cr",
    yoyGainDisplay: "+12.7%",
    rentalIncomeDisplay: "₹ 1.8 Lac/Mo",
    image:
      "https://i.pinimg.com/1200x/95/6a/7c/956a7ce082690edcc3190f0f048ed078.jpg",
  },
  {
    id: 2,
    title: "Modern Row House",
    location: "Bangalore, Karnataka",
    price: 21000000,
    type: "Row House",
    status: "Viewing Scheduled",
    date: "2023-11-20",
    currentValue: null,
    yoyGain: null,
    rentalIncome: null,
    priceDisplay: "₹ 2.1 Cr",
    currentValueDisplay: "N/A",
    yoyGainDisplay: "N/A",
    rentalIncomeDisplay: "N/A",
    image:
      "https://i.pinimg.com/474x/49/92/43/499243c94ce0910404c37653dc5bf900.jpg",
  },
  {
    id: 3,
    title: "Premium Residential Plot",
    location: "Gurgaon, Haryana",
    price: 8500000,
    type: "Plot",
    status: "Saved",
    date: "2024-01-05",
    currentValue: null,
    yoyGain: null,
    rentalIncome: null,
    priceDisplay: "₹ 85 Lac",
    currentValueDisplay: "N/A",
    yoyGainDisplay: "N/A",
    rentalIncomeDisplay: "N/A",
    image:
      "https://i.pinimg.com/1200x/de/a9/80/dea980956c39dce81de1e008fccf9f8b.jpg",
  },
];

/* --------------------------
   Utility formatter
   -------------------------- */
const formatCurrency = (amount) => {
  if (!amount && amount !== 0) return "N/A";
  if (amount >= 10000000) return `₹ ${(amount / 10000000).toFixed(1)} Cr`;
  if (amount >= 100000) return `₹ ${(amount / 100000).toFixed(1)} Lac`;
  return `₹ ${amount.toLocaleString("en-IN")}`;
};

/* --------------------------
   Stat Card
   -------------------------- */
const StatCard = ({ icon: Icon, label, value, accent }) => (
  <div className="p-4 rounded-2xl bg-gradient-to-br from-[#0a1a2a] to-[#021224] border border-white/10 shadow-lg backdrop-blur-sm">
    <div className="flex items-center gap-3">
      <div
        className={`p-2 rounded-lg bg-white/5 ring-1 ring-white/10 ${
          accent && "ring-teal-400/50"
        }`}
      >
        <Icon size={26} className="text-teal-400" />
      </div>
      <div>
        <p className="text-xs text-gray-400 uppercase tracking-wider">{label}</p>
        <p className="text-xl font-extrabold text-white mt-1">{value}</p>
      </div>
    </div>
  </div>
);

/* --------------------------
   Mini metric inside property card
   -------------------------- */
const MiniMetric = ({ label, value, accent, trend }) => {
  const isGain = trend && trend > 0;
  return (
    <div className="p-2 bg-white/5 rounded-md text-center backdrop-blur-sm">
      <div className="text-xs text-gray-400">{label}</div>
      <div className={`font-bold mt-1 ${accent ? "text-teal-400" : "text-white"}`}>
        {value}
      </div>
      {trend !== undefined && trend !== null && (
        <div className={`text-xs mt-1 ${isGain ? "text-emerald-400" : "text-rose-400"}`}>
          {isGain ? `+${(trend * 100).toFixed(1)}%` : `${(trend * 100).toFixed(1)}%`}
        </div>
      )}
    </div>
  );
};

const TagIconMini = () => <Tag size={12} className="inline-block text-teal-400" />;

/* --------------------------
   Property Card
   -------------------------- */
const PropertyCard = ({ property, onOpen }) => {
  const isOwned = property.status === "Owned";
  return (
    <article className="bg-gradient-to-br from-[#071426] to-[#021224] border border-white/10 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 hover:scale-[1.02]">
      <div className="md:flex">
        {/* Image */}
        <div className="md:w-80 w-full h-44 md:h-auto relative overflow-hidden">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://placehold.co/800x600/0b1220/ffffff?text=No+Image`;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

          <div className="absolute left-4 top-4">
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold ${
                isOwned ? "bg-teal-400 text-black" : "bg-amber-500 text-black"
              }`}
            >
              {property.status}
            </span>
          </div>

          <div className="absolute left-4 bottom-4">
            <div className="bg-black/50 px-3 py-1 rounded-md text-white text-sm font-bold">
              {property.priceDisplay}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-4 md:p-6">
          <div className="flex items-start justify-between">
            <div className="pr-3">
              <h3 className="text-white text-lg md:text-2xl font-extrabold truncate">
                {property.title}
              </h3>
              <p className="text-sm text-gray-300 mt-1 flex items-center gap-2">
                <MapPin size={14} className="text-gray-400" /> {property.location}
                <span className="ml-2 inline-flex items-center gap-1 bg-white/5 text-teal-400 text-xs px-2 py-0.5 rounded">
                  <TagIconMini /> {property.type}
                </span>
              </p>
            </div>

            <div className="text-right hidden md:block">
              <p className="text-sm text-gray-400">Acquired</p>
              <p className="text-xs text-gray-300">{property.date}</p>
            </div>
          </div>

          {/* Metrics */}
          {isOwned ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
              <MiniMetric label="Initial" value={property.priceDisplay} />
              <MiniMetric label="Current" value={property.currentValueDisplay} accent />
              <MiniMetric label="YOY" value={property.yoyGainDisplay} trend={property.yoyGain} />
              <MiniMetric label="Rent" value={property.rentalIncomeDisplay} />
            </div>
          ) : (
            <div className="mt-4 p-3 rounded-xl bg-white/5 border border-white/10 text-sm text-gray-300 backdrop-blur-sm">
              {property.status === "Viewing Scheduled" ? (
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-amber-300" />
                  Viewing confirmed for <strong className="text-gray-100 ml-1">{property.date}</strong>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Zap size={16} className="text-indigo-300" />
                  Saved to watchlist
                </div>
              )}
            </div>
          )}

          {/* CTA */}
          <div className="mt-4 flex gap-3">
            <button
              onClick={() => onOpen(property)}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-teal-400 text-black font-bold py-2 px-4 hover:brightness-110 transition"
            >
              <Eye size={16} /> View details
            </button>

            <div className="inline-flex gap-2">
              <button className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 transition">
                <Edit2 size={16} />
              </button>
              <button className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 transition">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

/* --------------------------
   Main Component
   -------------------------- */
export default function PropertiesDark() {
  const [properties, setProperties] = useState(mockProperties);
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortBy, setSortBy] = useState("date");
  const [sortOrder, setSortOrder] = useState("desc");
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const owned = properties.filter((p) => p.status === "Owned");
  const totalCurrent = owned.reduce((s, p) => s + (p.currentValue || 0), 0);
  const totalInitial = owned.reduce((s, p) => s + (p.price || 0), 0);
  const totalGain = totalCurrent - totalInitial;

  useEffect(() => {}, []);

  const filtered = properties.filter(
    (p) => filterStatus === "All" || p.status === filterStatus
  );

  const sorted = [...filtered].sort((a, b) => {
    let aVal, bVal;
    if (sortBy === "date") {
      aVal = new Date(a.date).getTime();
      bVal = new Date(b.date).getTime();
    } else if (sortBy === "price") {
      aVal = a.price || 0;
      bVal = b.price || 0;
    } else if (sortBy === "currentValue") {
      aVal = a.currentValue || -Infinity;
      bVal = b.currentValue || -Infinity;
    } else if (sortBy === "yoyGain") {
      aVal = a.yoyGain || -Infinity;
      bVal = b.yoyGain || -Infinity;
    } else {
      aVal = 0;
      bVal = 0;
    }
    return sortOrder === "asc" ? aVal - bVal : bVal - aVal;
  });

  const openModal = (p) => {
    setSelectedProperty(p);
    setShowModal(true);
    document.body.style.overflow = "hidden";
  };
  const closeModal = () => {
    setSelectedProperty(null);
    setShowModal(false);
    document.body.style.overflow = "unset";
  };

  return (
    <div className="min-h-screen w-full relative text-white font-sans">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#02111b] via-[#021827] to-[#041033] opacity-100"></div>
        <svg
          className="absolute inset-0 w-full h-full opacity-30 animate-lines"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="lineGrad" x1="0" x2="1">
              <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.06" />
              <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <g stroke="url(#lineGrad)" strokeWidth="0.8" strokeLinecap="round">
            {Array.from({ length: 20 }).map((_, i) => {
              const offset = i * 120;
              return (
                <line
                  key={i}
                  x1={-120 + offset}
                  y1="100%"
                  x2={120 + offset}
                  y2="-20%"
                  transform="translate(0,0)"
                />
              );
            })}
          </g>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              <span className="text-teal-400">Portfolio</span> & Properties
            </h1>
            <p className="text-sm text-gray-300 mt-1">
              Dark-themed view of your tracked properties — live values & actions.
            </p>
          </div>

          <div className="flex gap-3 w-full md:w-auto">
            <div className="hidden md:grid md:grid-cols-3 md:gap-3">
              <StatCard
                icon={Wallet}
                label="Total Current Value"
                value={formatCurrency(totalCurrent)}
              />
              <StatCard
                icon={TrendingUp}
                label="Net Gain"
                value={formatCurrency(Math.abs(totalGain))}
              />
              <StatCard icon={Calendar} label="Tracked" value={`${properties.length}`} />
            </div>
            <div className="md:hidden flex gap-2">
              <StatCard icon={Wallet} label="Value" value={formatCurrency(totalCurrent)} />
            </div>
          </div>
        </header>

        {/* Controls */}
        <div className="mt-8 bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col md:flex-row gap-3 items-center backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <Filter className="text-teal-400" />
            <span className="text-sm text-gray-300">Filter</span>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="ml-2 bg-transparent border border-white/10 px-3 py-2 rounded-md text-sm text-white"
            >
              <option value="All">All</option>
              <option value="Owned">Owned</option>
              <option value="Viewing Scheduled">Viewing Scheduled</option>
              <option value="Saved">Saved</option>
            </select>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <span className="text-sm text-gray-300 hidden sm:inline">Sort by</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border border-white/10 px-3 py-2 rounded-md text-sm text-white"
            >
              <option value="date">Acquired Date</option>
              <option value="currentValue">Current Value</option>
              <option value="price">Initial Price</option>
              <option value="yoyGain">YOY Gain</option>
            </select>
            <button
              onClick={() => setSortOrder((s) => (s === "asc" ? "desc" : "asc"))}
              className="px-3 py-2 rounded-md bg-white/5 text-white text-sm flex items-center gap-2"
            >
              <ChevronsUpDown size={16} />
              {sortOrder === "asc" ? "Asc" : "Desc"}
            </button>
          </div>
        </div>

        {/* Properties */}
        <main className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {sorted.map((p) => (
            <PropertyCard key={p.id} property={p} onOpen={openModal} />
          ))}
        </main>

        {/* CTA Band */}
        <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-[#041a28] to-[#021229] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-extrabold">Hungry for more deals?</h3>
            <p className="text-gray-300 text-sm mt-1">Browse latest curated listings.</p>
          </div>
          <div className="flex gap-3">
            <button className="px-5 py-2 bg-teal-400 text-black rounded-lg font-bold hover:brightness-110">
              Browse New Listings
            </button>
            <button className="px-5 py-2 border border-white/10 rounded-lg text-white/90 hover:bg-white/5">
              Add External Property
            </button>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-10 text-sm text-gray-400 text-center">
          © {new Date().getFullYear()} Spaceswala — premium dark UI
        </footer>
      </div>

      {/* Modal */}
      {showModal && selectedProperty && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={closeModal}
        >
          <div
            className="max-w-lg w-full bg-[#05202b] border border-white/10 rounded-2xl p-6 shadow-2xl backdrop-blur-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start gap-4">
              <div>
                <h2 className="text-xl font-extrabold">{selectedProperty.title}</h2>
                <p className="text-sm text-gray-300 mt-1">{selectedProperty.location}</p>
              </div>
              <button onClick={closeModal} className="text-gray-400 hover:text-white">
                ✕
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <StatCard icon={BarChart} label="Initial Price" value={selectedProperty.priceDisplay} />
              <StatCard icon={DollarSign} label="Current Value" value={selectedProperty.currentValueDisplay} />
            </div>

            <div className="mt-4 text-gray-300">
              <p><strong>Status:</strong> {selectedProperty.status}</p>
              <p className="mt-2"><strong>Type:</strong> {selectedProperty.type}</p>
              <p className="mt-2">
                <strong>Notes:</strong>{" "}
                {selectedProperty.yoyGainDisplay !== "N/A"
                  ? `YOY ${selectedProperty.yoyGainDisplay}`
                  : "No analytics available"}
              </p>
            </div>

            <div className="mt-6 flex gap-3">
              <button className="flex-1 bg-teal-400 text-black font-bold py-2 rounded-lg hover:brightness-110">
                Contact Agent
              </button>
              <button className="flex-1 border border-white/10 rounded-lg py-2 text-white hover:bg-white/5">
                Schedule Visit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Animated lines CSS */}
      <style>{`
        @keyframes slideLines {
          0% { transform: translateX(0); opacity: 0.25 }
          50% { transform: translateX(-120px); opacity: 0.35 }
          100% { transform: translateX(0); opacity: 0.25 }
        }
        .animate-lines { animation: slideLines 8s linear infinite; }
      `}</style>
    </div>
  );
}
