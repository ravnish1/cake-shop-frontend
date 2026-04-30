"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { 
  Home, 
  Cake, 
  PenTool, 
  PhoneCall, 
  Truck, 
  ChevronLeft, 
  CheckCircle, 
  Upload, 
  Star,
  Clock,
  Heart,
  X
} from "lucide-react";

// Types
type CakeData = {
  id: string;
  name: string;
  price: number;
  flavor: string;
  size: string;
  image: string;
  rating: number;
};

// Constants
const WHATSAPP_NUMBER = "7982082438"; // Trial number
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

// Dummy Data
const CAKES: CakeData[] = [
  {
    id: "1",
    name: "Classic Chocolate",
    price: 450,
    flavor: "Chocolate",
    size: "1 kg",
    image: "/chocolate_cake.png",
    rating: 4.8
  },
  {
    id: "2",
    name: "Fresh Strawberry",
    price: 500,
    flavor: "Strawberry",
    size: "1 kg",
    image: "/strawberry_cake.png",
    rating: 4.9
  },
  {
    id: "3",
    name: "Elegant Wedding",
    price: 2500,
    flavor: "Vanilla & Rose",
    size: "3 kg",
    image: "/wedding_cake.png",
    rating: 5.0
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [selectedCake, setSelectedCake] = useState<CakeData | null>(null);
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" } | null>(null);

  const showToast = (message: string, type: "success" | "info" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const navigateTo = (tab: string) => {
    setSelectedCake(null);
    setActiveTab(tab);
    window.scrollTo(0, 0);
  };

  // Views
  const renderView = () => {
    if (selectedCake) {
      return (
        <CakeDetailView
          cake={selectedCake}
          onBack={() => setSelectedCake(null)}
          onOrder={() => {
            showToast("Order placed successfully! We will prepare it soon.");
            setSelectedCake(null);
            setActiveTab("status");
          }}
        />
      );
    }

    switch (activeTab) {
      case "home":
        return <HomeView onSelectCake={(cake) => setSelectedCake(cake)} onBrowse={() => navigateTo("catalog")} onCustom={() => navigateTo("custom")} />;
      case "catalog":
        return <CatalogView onSelectCake={(cake) => setSelectedCake(cake)} />;
      case "custom":
        return <CustomCakeView onSubmit={() => {
          showToast("Custom cake request sent! We will call you soon.");
          setActiveTab("home");
        }} />;
      case "status":
        return <OrderStatusView />;
      case "contact":
        return <ContactView />;
      default:
        return <HomeView onSelectCake={(cake) => setSelectedCake(cake)} onBrowse={() => navigateTo("catalog")} onCustom={() => navigateTo("custom")} />;
    }
  };

  return (
    <div className="w-full min-h-screen bg-amber-50 relative flex flex-col pb-20 md:pb-0">

      {/* App Header */}
      <div className="bg-[#FFFBF0] pt-4 pb-3 px-4 md:px-8 flex items-center justify-between sticky top-0 z-40 shadow-sm border-b border-amber-100/50">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigateTo("home")}>
          <div className="bg-pink-100 p-1.5 rounded-full">
            <Cake className="w-6 h-6 text-pink-500" />
          </div>
          <h1 className="font-bold text-2xl text-amber-900 tracking-tight hover:text-pink-600 transition-colors">Sweet Bites</h1>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => navigateTo("home")} className={`font-bold transition-colors ${activeTab === 'home' && !selectedCake ? 'text-pink-600' : 'text-amber-800 hover:text-pink-500'}`}>Home</button>
          <button onClick={() => navigateTo("catalog")} className={`font-bold transition-colors ${activeTab === 'catalog' && !selectedCake ? 'text-pink-600' : 'text-amber-800 hover:text-pink-500'}`}>Our Cakes</button>
          <button onClick={() => navigateTo("custom")} className={`font-bold transition-colors ${activeTab === 'custom' && !selectedCake ? 'text-pink-600' : 'text-amber-800 hover:text-pink-500'}`}>Custom Cake</button>
          <button onClick={() => navigateTo("status")} className={`font-bold transition-colors ${activeTab === 'status' && !selectedCake ? 'text-pink-600' : 'text-amber-800 hover:text-pink-500'}`}>Track Order</button>
          <button onClick={() => navigateTo("contact")} className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-xl font-bold transition-transform active:scale-95 shadow-md">Call Us</button>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-6xl mx-auto md:p-6 fade-in">
        {renderView()}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-amber-100 px-6 py-3 flex justify-between items-center z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
        <NavItem icon={<Home />} label="Home" isActive={activeTab === "home" && !selectedCake} onClick={() => navigateTo("home")} />
        <NavItem icon={<Cake />} label="Cakes" isActive={activeTab === "catalog" && !selectedCake} onClick={() => navigateTo("catalog")} />
        <NavItem icon={<PenTool />} label="Custom" isActive={activeTab === "custom" && !selectedCake} onClick={() => navigateTo("custom")} />
        <NavItem icon={<Truck />} label="Status" isActive={activeTab === "status" && !selectedCake} onClick={() => navigateTo("status")} />
        <NavItem icon={<PhoneCall />} label="Call" isActive={activeTab === "contact" && !selectedCake} onClick={() => navigateTo("contact")} />
      </nav>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-2xl shadow-lg flex items-center gap-3 z-50 fade-in">
          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
          <p className="font-semibold text-sm md:text-base">{toast.message}</p>
        </div>
      )}

      {/* Floating WhatsApp CTA */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-6 md:bottom-10 md:right-10 z-[100] bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl shadow-green-500/40 transition-all hover:scale-110 active:scale-95 group"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        <span className="absolute right-full mr-4 bg-amber-900 text-white px-3 py-1.5 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
          Chat with Shop Owner
        </span>
      </a>
    </div>
  );
}

// ------------------------------------------------------------------
// VIEW COMPONENTS
// ------------------------------------------------------------------

function HomeView({ onSelectCake, onBrowse, onCustom }: { onSelectCake: (c: CakeData) => void, onBrowse: () => void, onCustom: () => void }) {
  return (
    <div className="pb-8">
      {/* Hero Section */}
      <div className="bg-pink-50 px-6 py-12 md:py-20 md:px-12 text-center md:text-left rounded-b-3xl md:rounded-3xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 md:mt-4">
        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-200 rounded-full blur-3xl opacity-40 -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-200 rounded-full blur-3xl opacity-40 translate-y-1/2 -translate-x-1/4"></div>

        <div className="relative z-10 md:max-w-xl">
          <h2 className="text-4xl md:text-6xl font-extrabold text-amber-950 leading-tight">
            Order Fresh Cakes <br className="hidden md:block" /> <span className="text-pink-500">From Home</span>
          </h2>
          <p className="mt-4 text-amber-800 text-lg md:text-xl font-medium">
            Delicious, eggless, and baked with love for your special moments. Freshly made in our local bakery and ready for same-day pickup.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button onClick={onBrowse} className="w-full sm:w-auto bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 px-8 rounded-2xl shadow-lg shadow-pink-500/30 transition-all active:scale-95 text-lg whitespace-nowrap">
              Browse Cakes
            </button>
            <button onClick={onCustom} className="w-full sm:w-auto bg-white hover:bg-amber-50 text-pink-600 border-2 border-pink-100 font-bold py-4 px-8 rounded-2xl transition-all active:scale-95 text-lg whitespace-nowrap">
              Order Custom Cake
            </button>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-2xl shadow-lg shadow-green-500/20 transition-all active:scale-95 text-lg flex items-center justify-center gap-2"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat
            </a>
          </div>
        </div>

        {/* Decorative Image for Desktop Hero */}
        <div className="hidden md:block relative w-80 h-80 rounded-full border-8 border-white shadow-xl overflow-hidden z-10 shrink-0">
          <Image src="/strawberry_cake.png" alt="Delicious Strawberry Cake" fill className="object-cover" />
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="flex justify-around items-center px-4 py-8 md:py-10 bg-white mt-6 mx-4 md:mx-0 rounded-2xl shadow-sm border border-amber-50 md:flex-row flex-col sm:flex-row gap-6">
        <div className="flex flex-col items-center text-center">
          <div className="bg-amber-100 p-3 rounded-full mb-3"><Star className="w-6 h-6 text-amber-600" fill="currentColor" /></div>
          <span className="text-sm md:text-base font-bold text-amber-900">Fresh Quality<br />Ingredients</span>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="bg-pink-100 p-3 rounded-full mb-3"><Clock className="w-6 h-6 text-pink-500" /></div>
          <span className="text-sm md:text-base font-bold text-amber-900">Same-Day<br />Pickup Available</span>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="bg-green-100 p-3 rounded-full mb-3"><Heart className="w-6 h-6 text-green-500" fill="currentColor" /></div>
          <span className="text-sm md:text-base font-bold text-amber-900">100% Local<br />Village Bakery</span>
        </div>
      </div>

      {/* Popular Cakes */}
      <div className="mt-12 px-5 md:px-0">
        <div className="flex justify-between items-end mb-6">
          <h3 className="text-2xl md:text-3xl font-bold text-amber-950">Popular Cakes</h3>
          <button onClick={onBrowse} className="text-pink-500 hover:text-pink-600 font-bold text-base md:text-lg transition-colors">See all</button>
        </div>

        {/* Responsive Grid instead of horizontal scroll for larger screens */}
        <div className="flex overflow-x-auto md:grid md:grid-cols-3 lg:grid-cols-4 gap-6 pb-6 -mx-5 px-5 md:mx-0 md:px-0 snap-x md:snap-none md:overflow-visible">
          {CAKES.map(cake => (
            <div key={cake.id} onClick={() => onSelectCake(cake)} className="cursor-pointer snap-center shrink-0 w-64 md:w-full bg-white rounded-3xl p-4 shadow-md hover:shadow-lg border border-amber-50 active:scale-95 transition-all group">
              <div className="relative h-48 w-full rounded-2xl overflow-hidden bg-amber-100 mb-4 group-hover:opacity-90 transition-opacity">
                <Image src={cake.image} alt={cake.name} fill className="object-cover" />
              </div>
              <div className="px-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-xl text-amber-950 leading-tight">{cake.name}</h4>
                  <span className="font-bold text-pink-600 bg-pink-50 px-2.5 py-1 rounded-lg text-sm whitespace-nowrap">₹{cake.price}</span>
                </div>
                <p className="text-amber-700 font-medium">{cake.size} • {cake.flavor}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CatalogView({ onSelectCake }: { onSelectCake: (c: CakeData) => void }) {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Birthday", "Wedding", "Chocolate", "Fruit"];

  return (
    <div className="p-5 md:p-8 bg-white md:rounded-3xl shadow-sm border border-amber-50 min-h-[80vh]">
      <h2 className="text-3xl md:text-4xl font-extrabold text-amber-950 mb-6 text-center md:text-left">Our Cake Menu</h2>

      {/* Filters */}
      <div className="flex flex-wrap md:flex-row overflow-x-auto gap-3 pb-4 mb-6">
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`whitespace-nowrap px-6 py-2.5 rounded-full font-bold text-sm md:text-base transition-colors ${filter === f ? 'bg-amber-800 text-white shadow-md' : 'bg-amber-50 text-amber-800 hover:bg-amber-100'}`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
        {CAKES.map(cake => (
          <CakeGridItem key={cake.id} cake={cake} onClick={() => onSelectCake(cake)} />
        ))}
        {/* Duplicates for visual filling */}
        {CAKES.map(cake => (
          <CakeGridItem key={cake.id + "_copy"} cake={cake} onClick={() => onSelectCake(cake)} />
        ))}
        {CAKES.map(cake => (
          <CakeGridItem key={cake.id + "_copy2"} cake={cake} onClick={() => onSelectCake(cake)} />
        ))}
      </div>
    </div>
  );
}

function CakeGridItem({ cake, onClick }: { cake: CakeData, onClick: () => void }) {
  return (
    <div onClick={onClick} className="cursor-pointer bg-white rounded-2xl p-3 shadow-md hover:shadow-xl border border-amber-100 active:scale-95 transition-all flex flex-col group">
      <div className="relative h-36 md:h-48 w-full rounded-xl overflow-hidden bg-amber-100 mb-3 group-hover:opacity-90 transition-opacity">
        <Image src={cake.image} alt={cake.name} fill className="object-cover" />
      </div>
      <h4 className="font-bold text-base md:text-lg text-amber-950 line-clamp-2 leading-tight">{cake.name}</h4>
      <p className="text-amber-700 text-sm mt-1 mb-3">{cake.flavor}</p>
      <div className="mt-auto pt-2 flex justify-between items-center border-t border-amber-50">
        <span className="font-bold text-pink-600 text-lg">₹{cake.price}</span>
        <button className="bg-pink-50 hover:bg-pink-100 text-pink-600 px-3 py-1.5 rounded-lg text-sm font-bold transition-colors">Select</button>
      </div>
    </div>
  );
}

function CakeDetailView({ cake, onBack, onOrder }: { cake: CakeData, onBack: () => void, onOrder: () => void }) {
  const [message, setMessage] = useState("");

  return (
    <div className="md:p-8 min-h-full">
      <div className="bg-white md:rounded-3xl shadow-lg border border-amber-50 overflow-hidden flex flex-col md:flex-row pb-24 md:pb-0">

        {/* Mobile Header Image */}
        <div className="relative h-72 w-full md:w-1/2 md:h-auto bg-amber-100 md:hidden">
          <Image src={cake.image} alt={cake.name} fill className="object-cover" />
          <button onClick={onBack} className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-md text-amber-900">
            <ChevronLeft className="w-6 h-6" />
          </button>
        </div>

        {/* Desktop Image */}
        <div className="hidden md:block relative w-1/2 min-h-[500px] bg-amber-100">
          <Image src={cake.image} alt={cake.name} fill className="object-cover" />
          <button onClick={onBack} className="absolute top-6 left-6 bg-white p-3 rounded-full shadow-lg text-amber-900 hover:text-pink-600 hover:scale-105 transition-all">
            <ChevronLeft className="w-6 h-6" />
          </button>
        </div>

        {/* Details Form */}
        <div className="p-6 md:p-12 -mt-6 md:mt-0 bg-white rounded-t-3xl md:rounded-none relative z-10 flex-1 flex flex-col justify-center">

          <div className="hidden md:block mb-6">
            <button onClick={onBack} className="text-amber-600 font-bold hover:text-pink-600 flex items-center gap-1">
              <ChevronLeft className="w-5 h-5" /> Back to Catalog
            </button>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-2">
            <h2 className="text-3xl md:text-5xl font-extrabold text-amber-950 leading-tight">{cake.name}</h2>
            <span className="text-3xl md:text-4xl font-extrabold text-pink-500 whitespace-nowrap">₹{cake.price}</span>
          </div>

          <p className="text-amber-700 font-medium text-lg md:text-xl border-b border-amber-100 pb-6">{cake.flavor} • {cake.size} • 100% Eggless</p>

          <div className="mt-6 md:mt-8">
            <label className="block text-amber-900 font-bold mb-3 md:text-lg">Message to write on Cake</label>
            <input
              type="text"
              placeholder="e.g. Happy Birthday Rahul"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-amber-50 border-2 border-amber-200 rounded-xl px-5 py-4 text-amber-900 font-medium focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 text-lg transition-all"
            />
          </div>

          <div className="mt-8 bg-pink-50 p-5 rounded-2xl border border-pink-100 flex items-start gap-4">
            <div className="bg-white p-2 rounded-full shadow-sm"><Clock className="w-6 h-6 text-pink-500" /></div>
            <div>
              <h4 className="font-bold text-amber-900 text-lg">Fast Pickup Available</h4>
              <p className="text-amber-700">Order now and collect from our store in just 2-3 hours.</p>
            </div>
          </div>

          {/* Desktop Order Buttons */}
          <div className="hidden md:flex flex-col gap-4 mt-10">
            <button onClick={onOrder} className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-5 rounded-2xl text-xl shadow-xl shadow-pink-500/30 active:scale-95 transition-transform">
              Place Order Now
            </button>
            <a
              href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`Hi! I'm interested in the ${cake.name}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-5 rounded-2xl text-xl shadow-xl shadow-green-500/20 active:scale-95 transition-transform flex items-center justify-center gap-3"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat to Order
            </a>
          </div>
        </div>

        {/* Mobile Fixed Bottom Action */}
        <div className="md:hidden fixed bottom-0 left-0 w-full bg-white p-4 shadow-[0_-4px_15px_rgba(0,0,0,0.05)] z-30 flex gap-3">
          <button onClick={onOrder} className="flex-1 bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 rounded-2xl text-lg shadow-lg shadow-pink-500/30 active:scale-95 transition-transform">
            Order Now
          </button>
          <a
            href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`Hi! I'm interested in the ${cake.name}.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-2xl shadow-lg shadow-green-500/30 active:scale-95 transition-transform"
          >
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}

function CustomCakeView({ onSubmit }: { onSubmit: () => void }) {
  const [image, setImage] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("File size exceeds 5MB limit.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const removeImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImage(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="p-5 md:p-8 max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-extrabold text-amber-950 mb-3">Request a Custom Cake</h2>
        <p className="text-amber-700 font-medium text-lg">Have a dream design? Upload a photo and describe it. We'll bake it to perfection!</p>
      </div>

      <div className="bg-white p-6 md:p-10 rounded-3xl shadow-lg border border-amber-100">
        
        {/* Hidden File Input */}
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleImageUpload} 
          accept="image/*" 
          className="hidden" 
        />

        {/* Upload Box / Preview */}
        {!image ? (
          <div 
            onClick={triggerUpload}
            className="border-2 border-dashed border-pink-300 bg-pink-50 hover:bg-pink-100 transition-colors cursor-pointer rounded-2xl p-10 flex flex-col items-center justify-center text-center mb-8"
          >
            <div className="bg-white p-4 rounded-full shadow-md mb-4">
              <Upload className="w-8 h-8 text-pink-500" />
            </div>
            <span className="font-bold text-xl text-amber-900">Tap to upload a reference photo</span>
            <span className="text-amber-600 mt-2">JPG, PNG up to 5MB</span>
          </div>
        ) : (
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden mb-8 shadow-inner bg-amber-50 group">
            <Image src={image} alt="Custom cake reference" fill className="object-contain" />
            <button 
              onClick={removeImage}
              className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-full shadow-lg hover:bg-red-600 transition-colors z-20"
            >
              <X className="w-5 h-5" />
            </button>
            <div 
              onClick={triggerUpload}
              className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
            >
              <span className="text-white font-bold text-lg">Change Photo</span>
            </div>
          </div>
        )}

        {/* Description */}
        <div className="mb-8">
          <label className="block text-amber-900 font-bold mb-3 text-lg">Describe Your Cake Ideas</label>
          <textarea
            rows={5}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="I want a 2kg vanilla cake shaped like a car for my son's birthday... make the car red!"
            className="w-full bg-amber-50 border-2 border-amber-200 rounded-xl px-5 py-4 text-amber-900 font-medium focus:outline-none focus:ring-2 focus:ring-pink-400 text-lg resize-none transition-all"
          ></textarea>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={onSubmit} 
            disabled={!image && !description}
            className="flex-1 bg-amber-800 hover:bg-amber-900 disabled:bg-amber-200 disabled:cursor-not-allowed text-white font-bold py-5 rounded-2xl text-xl shadow-xl active:scale-95 transition-transform"
          >
            Send Custom Request
          </button>
          <a
            href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`Hi! I want to discuss a custom cake design.${description ? `\n\nIdeas: ${description}` : ''}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-5 rounded-2xl text-xl shadow-xl shadow-green-500/20 active:scale-95 transition-transform flex items-center justify-center gap-3"
          >
            <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Discuss on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

function OrderStatusView() {
  return (
    <div className="p-5 md:p-8 max-w-2xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-extrabold text-amber-950 mb-8 text-center md:text-left">Track Your Order</h2>

      <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-amber-100">
        <div className="flex justify-between items-center border-b border-amber-100 pb-5 mb-8">
          <h3 className="font-bold text-2xl text-amber-900">Order #1024</h3>
          <span className="bg-pink-100 text-pink-600 font-bold px-4 py-1.5 rounded-full">Preparing</span>
        </div>

        <div className="relative ml-6 md:ml-12 mt-4">
          <div className="absolute top-2 left-[-21px] h-[calc(100%-40px)] w-1 bg-amber-100 rounded-full"></div>
          <div className="absolute top-2 left-[-21px] h-[50%] w-1 bg-pink-500 rounded-full transition-all duration-1000"></div>

          {/* Step 1 */}
          <div className="relative z-10 flex gap-6 mb-12">
            <div className="absolute left-[-32px] w-6 h-6 rounded-full bg-green-500 border-4 border-white flex items-center justify-center shadow-md">
              <CheckCircle className="w-4 h-4 text-white" />
            </div>
            <div>
              <h4 className="font-bold text-xl text-green-600 mb-1">Order Received</h4>
              <p className="text-amber-600 font-medium bg-green-50 inline-block px-3 py-1 rounded-lg">Today, 10:30 AM</p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="relative z-10 flex gap-6 mb-12">
            <div className="absolute left-[-32px] w-6 h-6 rounded-full bg-pink-500 border-4 border-white flex items-center justify-center shadow-md animate-pulse">
              <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
            </div>
            <div>
              <h4 className="font-bold text-xl text-amber-950 mb-1">In Preparation</h4>
              <p className="text-amber-700 font-medium">Chef is currently baking and decorating your cake!</p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="relative z-10 flex gap-6">
            <div className="absolute left-[-32px] w-6 h-6 rounded-full bg-amber-200 border-4 border-white flex items-center justify-center shadow-md">
            </div>
            <div className="opacity-50">
              <h4 className="font-bold text-xl text-amber-900 mb-1">Ready for Pickup</h4>
              <p className="text-amber-600 font-medium">Estimated: 12:30 PM</p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-amber-100 text-center">
          <p className="text-amber-800 font-bold mb-4">Need help with your order?</p>
          <a
            href={`${WHATSAPP_LINK}?text=${encodeURIComponent("Hi! I need help with my order #1024.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-50 hover:bg-green-100 text-green-700 font-bold py-3 px-6 rounded-xl transition-colors"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chat with Bakery
          </a>
        </div>
      </div>
    </div>
  );
}

function ContactView() {
  return (
    <div className="p-5 md:p-8 max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-extrabold text-amber-950 mb-3">Get in Touch</h2>
        <p className="text-amber-700 font-medium text-lg">Have a question or need to change your order? We are always here to help.</p>
      </div>

      <div className="flex flex-col gap-6">
        {/* Call Button */}
        <a href="tel:1234567890" className="bg-amber-800 hover:bg-amber-900 text-white p-8 rounded-3xl flex items-center gap-6 shadow-xl active:scale-95 transition-all group">
          <div className="bg-white/20 p-4 rounded-full group-hover:scale-110 transition-transform">
            <PhoneCall className="w-10 h-10 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-2xl md:text-3xl mb-1">Call Bakery Owner</h3>
            <p className="text-amber-200 font-medium text-lg">Click to dial instantly</p>
          </div>
        </a>

        {/* WhatsApp Button */}
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-600 text-white p-8 rounded-3xl flex items-center gap-6 shadow-xl active:scale-95 transition-all group"
        >
          <div className="bg-white/20 p-4 rounded-full group-hover:scale-110 transition-transform">
            <svg viewBox="0 0 24 24" className="w-10 h-10 fill-current" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </div>
          <div>
            <h3 className="font-bold text-2xl md:text-3xl mb-1">WhatsApp Us</h3>
            <p className="text-green-100 font-medium text-lg">Chat with us for quick questions</p>
          </div>
        </a>
      </div>

      <div className="mt-10 bg-white p-8 rounded-3xl border border-amber-100 shadow-lg text-center flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="md:text-left">
          <h4 className="font-extrabold text-2xl text-amber-900 mb-2">Visit Our Shop</h4>
          <p className="text-amber-700 font-medium text-lg leading-relaxed">123 Main Market Road,<br />Near City Square, Village</p>
        </div>
        <div className="bg-amber-50 px-6 py-4 rounded-2xl border border-amber-200">
          <p className="text-amber-900 font-bold mb-1">Opening Hours</p>
          <p className="text-amber-700 font-medium">9:00 AM - 9:00 PM</p>
          <p className="text-amber-700 font-medium">Everyday</p>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------
// HELPERS
// ------------------------------------------------------------------

function NavItem({ icon, label, isActive, onClick }: { icon: React.ReactNode, label: string, isActive: boolean, onClick: () => void }) {
  return (
    <button onClick={onClick} className={`flex flex-col items-center gap-1 ${isActive ? 'text-pink-600' : 'text-amber-400 hover:text-amber-600'}`}>
      <div className={`p-1.5 rounded-xl transition-all ${isActive ? 'bg-pink-50 scale-110' : ''}`}>
        {icon}
      </div>
      <span className={`text-[10px] sm:text-xs font-bold ${isActive ? 'opacity-100' : 'opacity-80'}`}>{label}</span>
    </button>
  );
}
