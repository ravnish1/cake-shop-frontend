"use client";

import { useState, useEffect } from "react";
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
  Heart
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
    <div className="max-w-md mx-auto min-h-screen bg-amber-50 shadow-xl overflow-hidden relative flex flex-col pb-20">
      
      {/* App Header (Mobile Status Bar Area Simulator) */}
      <div className="bg-[#FFFBF0] pt-4 pb-3 px-4 flex items-center justify-between sticky top-0 z-10 shadow-sm border-b border-amber-100/50">
        <div className="flex items-center gap-2">
          <div className="bg-pink-100 p-1.5 rounded-full">
            <Cake className="w-5 h-5 text-pink-500" />
          </div>
          <h1 className="font-bold text-xl text-amber-900 tracking-tight">Sweet Bites</h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto fade-in">
        {renderView()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full max-w-md bg-white border-t border-amber-100 px-6 py-3 flex justify-between items-center z-20 shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
        <NavItem icon={<Home />} label="Home" isActive={activeTab === "home"} onClick={() => navigateTo("home")} />
        <NavItem icon={<Cake />} label="Cakes" isActive={activeTab === "catalog"} onClick={() => navigateTo("catalog")} />
        <NavItem icon={<PenTool />} label="Custom" isActive={activeTab === "custom"} onClick={() => navigateTo("custom")} />
        <NavItem icon={<Truck />} label="Status" isActive={activeTab === "status"} onClick={() => navigateTo("status")} />
        <NavItem icon={<PhoneCall />} label="Call" isActive={activeTab === "contact"} onClick={() => navigateTo("contact")} />
      </nav>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-2xl shadow-lg flex items-center gap-3 z-50 fade-in">
          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
          <p className="font-semibold text-sm">{toast.message}</p>
        </div>
      )}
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
      <div className="bg-pink-50 px-6 py-10 text-center rounded-b-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-pink-200 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-amber-200 rounded-full blur-2xl opacity-50 translate-y-1/2 -translate-x-1/4"></div>
        
        <h2 className="text-3xl font-extrabold text-amber-950 leading-tight relative z-10">
          Order Fresh Cakes <br/> <span className="text-pink-500">From Home</span>
        </h2>
        <p className="mt-3 text-amber-800 text-base font-medium relative z-10">
          Delicious, eggless, and baked with love for your special moments.
        </p>
        
        <div className="mt-8 flex flex-col gap-3 relative z-10">
          <button onClick={onBrowse} className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-pink-500/30 transition-all active:scale-95 text-lg">
            Browse Cakes
          </button>
          <button onClick={onCustom} className="w-full bg-white hover:bg-amber-50 text-pink-600 border-2 border-pink-100 font-bold py-3.5 px-6 rounded-2xl transition-all active:scale-95 text-lg">
            Order Custom Cake
          </button>
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="flex justify-around items-center px-4 py-6 bg-white mt-4 mx-4 rounded-2xl shadow-sm border border-amber-50">
        <div className="flex flex-col items-center text-center">
          <div className="bg-amber-100 p-2 rounded-full mb-2"><Star className="w-5 h-5 text-amber-600" fill="currentColor" /></div>
          <span className="text-xs font-bold text-amber-900">Fresh<br/>Ingredients</span>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="bg-pink-100 p-2 rounded-full mb-2"><Clock className="w-5 h-5 text-pink-500" /></div>
          <span className="text-xs font-bold text-amber-900">Same-Day<br/>Pickup</span>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="bg-green-100 p-2 rounded-full mb-2"><Heart className="w-5 h-5 text-green-500" fill="currentColor" /></div>
          <span className="text-xs font-bold text-amber-900">Local<br/>Bakery</span>
        </div>
      </div>

      {/* Popular Cakes */}
      <div className="mt-8 px-5">
        <div className="flex justify-between items-end mb-4">
          <h3 className="text-xl font-bold text-amber-950">Popular Cakes</h3>
          <button onClick={onBrowse} className="text-pink-500 font-bold text-sm">See all</button>
        </div>
        <div className="flex overflow-x-auto gap-4 pb-4 -mx-5 px-5 snap-x">
          {CAKES.map(cake => (
            <div key={cake.id} onClick={() => onSelectCake(cake)} className="snap-center shrink-0 w-64 bg-white rounded-3xl p-3 shadow-md border border-amber-50 active:scale-95 transition-transform">
              <div className="relative h-48 w-full rounded-2xl overflow-hidden bg-amber-100">
                <Image src={cake.image} alt={cake.name} fill className="object-cover" />
              </div>
              <div className="mt-3 px-1">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-lg text-amber-950 leading-tight">{cake.name}</h4>
                  <span className="font-bold text-pink-500 bg-pink-50 px-2 py-0.5 rounded-lg text-sm">₹{cake.price}</span>
                </div>
                <p className="text-amber-700 text-sm mt-1">{cake.size} • {cake.flavor}</p>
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
    <div className="p-5">
      <h2 className="text-2xl font-bold text-amber-950 mb-4">Our Cakes</h2>
      
      {/* Filters */}
      <div className="flex overflow-x-auto gap-2 pb-2 -mx-5 px-5 mb-4">
        {filters.map(f => (
          <button 
            key={f}
            onClick={() => setFilter(f)}
            className={`whitespace-nowrap px-5 py-2 rounded-full font-bold text-sm transition-colors ${filter === f ? 'bg-amber-800 text-white shadow-md' : 'bg-white text-amber-800 border border-amber-200'}`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-4">
        {CAKES.map(cake => (
          <div key={cake.id} onClick={() => onSelectCake(cake)} className="bg-white rounded-2xl p-2 shadow-sm border border-amber-100 active:scale-95 transition-transform flex flex-col">
            <div className="relative h-32 w-full rounded-xl overflow-hidden bg-amber-100 mb-2">
              <Image src={cake.image} alt={cake.name} fill className="object-cover" />
            </div>
            <h4 className="font-bold text-sm text-amber-950 line-clamp-1">{cake.name}</h4>
            <div className="mt-auto pt-2 flex justify-between items-center">
              <span className="font-bold text-pink-500 text-sm">₹{cake.price}</span>
              <button className="bg-amber-100 text-amber-900 px-2 py-1 rounded-lg text-xs font-bold">Select</button>
            </div>
          </div>
        ))}
        {/* Duplicate for visual filling in mockup */}
        {CAKES.map(cake => (
          <div key={cake.id + "_copy"} onClick={() => onSelectCake(cake)} className="bg-white rounded-2xl p-2 shadow-sm border border-amber-100 active:scale-95 transition-transform flex flex-col">
            <div className="relative h-32 w-full rounded-xl overflow-hidden bg-amber-100 mb-2">
              <Image src={cake.image} alt={cake.name} fill className="object-cover" />
            </div>
            <h4 className="font-bold text-sm text-amber-950 line-clamp-1">{cake.name}</h4>
            <div className="mt-auto pt-2 flex justify-between items-center">
              <span className="font-bold text-pink-500 text-sm">₹{cake.price}</span>
              <button className="bg-amber-100 text-amber-900 px-2 py-1 rounded-lg text-xs font-bold">Select</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CakeDetailView({ cake, onBack, onOrder }: { cake: CakeData, onBack: () => void, onOrder: () => void }) {
  const [message, setMessage] = useState("");
  
  return (
    <div className="bg-white min-h-full pb-24">
      {/* Header */}
      <div className="relative h-72 w-full bg-amber-100">
        <Image src={cake.image} alt={cake.name} fill className="object-cover" />
        <button onClick={onBack} className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-md text-amber-900">
          <ChevronLeft className="w-6 h-6" />
        </button>
      </div>

      {/* Details */}
      <div className="p-6 -mt-6 bg-white rounded-t-3xl relative z-10 shadow-[0_-10px_20px_rgba(0,0,0,0.05)]">
        <div className="flex justify-between items-start mb-2">
          <h2 className="text-2xl font-extrabold text-amber-950 leading-tight">{cake.name}</h2>
          <span className="text-2xl font-extrabold text-pink-500">₹{cake.price}</span>
        </div>
        
        <p className="text-amber-700 font-medium">{cake.flavor} • {cake.size}</p>

        <div className="mt-6">
          <label className="block text-amber-900 font-bold mb-2">Message on Cake</label>
          <input 
            type="text" 
            placeholder="e.g. Happy Birthday Rahul" 
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-amber-900 font-medium focus:outline-none focus:ring-2 focus:ring-pink-300"
          />
        </div>

        <div className="mt-6 bg-amber-50 p-4 rounded-xl border border-amber-100">
          <h4 className="font-bold text-amber-900 mb-1">Pickup Information</h4>
          <p className="text-sm text-amber-700">Available for pickup today after 2 hours.</p>
        </div>
      </div>

      {/* Fixed Bottom Action */}
      <div className="fixed bottom-0 w-full max-w-md bg-white p-4 shadow-[0_-4px_15px_rgba(0,0,0,0.05)] z-30">
        <button onClick={onOrder} className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 rounded-2xl text-xl shadow-lg shadow-pink-500/30 active:scale-95 transition-transform">
          Order Now
        </button>
      </div>
    </div>
  );
}

function CustomCakeView({ onSubmit }: { onSubmit: () => void }) {
  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold text-amber-950 mb-2">Custom Cake</h2>
      <p className="text-amber-700 font-medium mb-6">Have a design in mind? Upload a photo and describe it, we'll make it happen!</p>

      <div className="bg-white p-5 rounded-3xl shadow-sm border border-amber-100">
        
        {/* Upload Box */}
        <div className="border-2 border-dashed border-amber-300 bg-amber-50 rounded-2xl p-8 flex flex-col items-center justify-center text-center mb-6">
          <div className="bg-white p-3 rounded-full shadow-sm mb-3">
            <Upload className="w-6 h-6 text-pink-500" />
          </div>
          <span className="font-bold text-amber-900">Tap to upload photo</span>
          <span className="text-xs text-amber-600 mt-1">Show us your dream cake design</span>
        </div>

        {/* Description */}
        <div className="mb-6">
          <label className="block text-amber-900 font-bold mb-2">Describe Your Cake</label>
          <textarea 
            rows={4}
            placeholder="I want a 2kg vanilla cake shaped like a car for my son's birthday..." 
            className="w-full bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-amber-900 font-medium focus:outline-none focus:ring-2 focus:ring-pink-300 resize-none"
          ></textarea>
        </div>

        <button onClick={onSubmit} className="w-full bg-amber-800 text-white font-bold py-4 rounded-2xl text-lg shadow-lg active:scale-95 transition-transform">
          Send Request
        </button>
      </div>
    </div>
  );
}

function OrderStatusView() {
  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold text-amber-950 mb-6">Order Status</h2>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-amber-100">
        <h3 className="font-bold text-lg text-amber-900 border-b border-amber-100 pb-3 mb-5">Order #1024</h3>
        
        <div className="relative ml-4">
          <div className="absolute top-2 left-[11px] h-[calc(100%-24px)] w-0.5 bg-amber-100"></div>
          
          {/* Step 1 */}
          <div className="relative z-10 flex gap-4 mb-8">
            <div className="w-6 h-6 rounded-full bg-green-500 border-4 border-white flex items-center justify-center shadow-sm">
              <CheckCircle className="w-3 h-3 text-white" />
            </div>
            <div>
              <h4 className="font-bold text-green-600">Order Received</h4>
              <p className="text-xs text-amber-600 font-medium">Today, 10:30 AM</p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="relative z-10 flex gap-4 mb-8">
            <div className="w-6 h-6 rounded-full bg-pink-500 border-4 border-white flex items-center justify-center shadow-sm animate-pulse">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
            <div>
              <h4 className="font-bold text-amber-950">In Preparation</h4>
              <p className="text-xs text-amber-600 font-medium">We are baking your cake!</p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="relative z-10 flex gap-4">
            <div className="w-6 h-6 rounded-full bg-amber-200 border-4 border-white flex items-center justify-center shadow-sm">
            </div>
            <div>
              <h4 className="font-bold text-amber-400">Ready for Pickup</h4>
              <p className="text-xs text-amber-400 font-medium">Estimated: 12:30 PM</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function ContactView() {
  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold text-amber-950 mb-2">Contact Us</h2>
      <p className="text-amber-700 font-medium mb-6">Need help? We are just a call away.</p>

      <div className="flex flex-col gap-4">
        {/* Call Button */}
        <a href="tel:1234567890" className="bg-amber-800 text-white p-6 rounded-3xl flex items-center gap-4 shadow-md active:scale-95 transition-transform">
          <div className="bg-white/20 p-3 rounded-full">
            <PhoneCall className="w-8 h-8 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-xl">Call Bakery Owner</h3>
            <p className="text-amber-200 text-sm font-medium">Tap to dial instantly</p>
          </div>
        </a>

        {/* WhatsApp Button */}
        <a href="#" className="bg-green-500 text-white p-6 rounded-3xl flex items-center gap-4 shadow-md active:scale-95 transition-transform">
          <div className="bg-white/20 p-3 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
          </div>
          <div>
            <h3 className="font-bold text-xl">WhatsApp Us</h3>
            <p className="text-green-100 text-sm font-medium">Chat for quick questions</p>
          </div>
        </a>
      </div>

      <div className="mt-8 bg-white p-5 rounded-3xl border border-amber-100 shadow-sm text-center">
        <h4 className="font-bold text-amber-900 mb-2">Shop Address</h4>
        <p className="text-amber-700 font-medium">123 Main Market Road,<br/>Near City Square, Village</p>
        <p className="text-amber-700 font-medium mt-2">Open: 9:00 AM - 9:00 PM</p>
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
      <span className={`text-[10px] font-bold ${isActive ? 'opacity-100' : 'opacity-80'}`}>{label}</span>
    </button>
  );
}
