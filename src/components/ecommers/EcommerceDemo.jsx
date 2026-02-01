import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShoppingBag, Heart, Star, Minus, Plus, Trash2, 
  CreditCard, Truck, ShieldCheck, 
  Tag, ShoppingCart, ArrowRight ,
  MapPin , 
    X , CheckCircle2, Clock
} from "lucide-react";


// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative bg-zinc-950/50 overflow-hidden ${className}`}>
    <h3 className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-8 border-b border-white/5 pb-4 flex items-center gap-2">
      <ShoppingBag size={14} /> {title}
    </h3>
    <div className="w-full flex items-center justify-center relative">
      {children}
    </div>
  </div>
);

// --- 1. PRODUCT CARD (Quick Add) ---
const ProductCard = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [liked, setLiked] = useState(false);

  return (
    <div 
      className="w-64 bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
       <div className="h-64 relative overflow-hidden bg-white/5">
          <img 
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600" 
            alt="Shoe" 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 mix-blend-overlay opacity-80" 
          />
          
          <button 
            onClick={() => setLiked(!liked)}
            className="absolute top-3 right-3 p-2 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-red-500 transition-colors"
          >
             <Heart size={16} fill={liked ? "currentColor" : "none"} className={liked ? "text-red-500" : ""} />
          </button>

          <AnimatePresence>
             {isHovered && (
                <motion.div 
                   initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
                   transition={{ type: "spring", damping: 20 }}
                   className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent"
                >
                   <button className="w-full py-3 bg-white text-black font-bold rounded-xl text-sm hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2">
                      <ShoppingBag size={16} /> Quick Add
                   </button>
                </motion.div>
             )}
          </AnimatePresence>
       </div>
       
       <div className="p-4">
          <div className="flex justify-between items-start mb-1">
             <h4 className="text-white font-bold">Nike Air Max</h4>
             <span className="text-emerald-400 font-mono font-bold">$129</span>
          </div>
          <p className="text-zinc-500 text-xs">Men's Running Shoe</p>
       </div>
    </div>
  );
};

// --- 2. QUANTITY SELECTOR ---
const QuantitySelector = () => {
  const [count, setCount] = useState(1);
  return (
    <div className="flex items-center gap-3 bg-zinc-900 border border-white/10 rounded-full p-1 px-2 w-fit">
       <button 
         onClick={() => setCount(Math.max(1, count - 1))}
         className="w-8 h-8 flex items-center justify-center rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors"
       >
          <Minus size={14} />
       </button>
       <span className="w-8 text-center text-white font-mono font-bold">{count}</span>
       <button 
         onClick={() => setCount(count + 1)}
         className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-black hover:bg-zinc-200 transition-colors"
       >
          <Plus size={14} />
       </button>
    </div>
  );
};

// --- 3. CART ITEM (Row) ---
const CartItem = () => {
  return (
    <div className="flex gap-4 p-4 bg-zinc-900/50 border border-white/10 rounded-xl w-full max-w-md group">
       <div className="w-20 h-20 bg-zinc-800 rounded-lg overflow-hidden shrink-0">
          <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=200" className="w-full h-full object-cover opacity-80" />
       </div>
       <div className="flex-1 flex flex-col justify-between">
          <div className="flex justify-between">
             <div>
                <h4 className="text-white font-bold text-sm">Minimal Watch</h4>
                <p className="text-zinc-500 text-xs">Black / Leather</p>
             </div>
             <button className="text-zinc-600 hover:text-red-500 transition-colors">
                <Trash2 size={16} />
             </button>
          </div>
          <div className="flex justify-between items-end">
             <div className="text-xs text-zinc-400 bg-zinc-800 px-2 py-1 rounded">Qty: 1</div>
             <span className="text-white font-mono font-bold">$240.00</span>
          </div>
       </div>
    </div>
  );
};

// --- 4. ORDER SUMMARY ---
const OrderSummary = () => {
  return (
    <div className="w-full max-w-sm bg-zinc-900 border border-white/10 rounded-2xl p-6">
       <h4 className="text-white font-bold mb-6">Order Summary</h4>
       <div className="space-y-3 mb-6 border-b border-white/5 pb-6">
          <div className="flex justify-between text-sm">
             <span className="text-zinc-400">Subtotal</span>
             <span className="text-white">$369.00</span>
          </div>
          <div className="flex justify-between text-sm">
             <span className="text-zinc-400">Shipping</span>
             <span className="text-white">$12.00</span>
          </div>
          <div className="flex justify-between text-sm">
             <span className="text-zinc-400">Tax</span>
             <span className="text-white">$34.20</span>
          </div>
       </div>
       <div className="flex justify-between items-center mb-6">
          <span className="text-white font-bold">Total</span>
          <span className="text-2xl font-bold text-emerald-400">$415.20</span>
       </div>
       <button className="w-full py-3 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-colors flex justify-center gap-2">
          Checkout <ArrowRight size={18} />
       </button>
    </div>
  );
};

// --- 5. CATEGORY TILE ---
const CategoryTile = () => {
  return (
    <div className="relative w-64 h-40 rounded-2xl overflow-hidden group cursor-pointer">
       <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10"></div>
       <img src="https://images.unsplash.com/photo-1596462502278-27bfdd403348?q=80&w=400" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
       <div className="absolute inset-0 z-20 flex flex-col items-center justify-center">
          <h3 className="text-2xl font-bold text-white tracking-tight">Gaming</h3>
          <span className="text-xs text-zinc-300 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-1 mt-2">
             Shop Now <ArrowRight size={12} />
          </span>
       </div>
    </div>
  );
};

// --- 6. ADD TO CART BUTTON (Interactive) ---
const AddToCartBtn = () => {
  const [state, setState] = useState("idle"); // idle, loading, done

  const handleClick = () => {
     setState("loading");
     setTimeout(() => {
        setState("done");
        setTimeout(() => setState("idle"), 2000);
     }, 1500);
  };

  return (
    <button 
      onClick={handleClick}
      className={`relative overflow-hidden h-12 rounded-full font-bold text-sm transition-all duration-300 ${
         state === "done" ? "w-12 bg-green-500 text-black" : "w-40 bg-white text-black hover:bg-zinc-200"
      }`}
    >
       <AnimatePresence mode="wait">
          {state === "idle" && (
             <motion.div key="idle" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="flex items-center justify-center gap-2">
                <ShoppingBag size={18} /> Add to Cart
             </motion.div>
          )}
          {state === "loading" && (
             <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
             </motion.div>
          )}
          {state === "done" && (
             <motion.div key="done" initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center justify-center">
                <Tag size={20} />
             </motion.div>
          )}
       </AnimatePresence>
    </button>
  );
};

// --- 7. PRODUCT GALLERY (Thumbnails) ---
const ProductGallery = () => {
  const [active, setActive] = useState(0);
  const images = [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400",
    "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=400",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=400",
  ];

  return (
    <div className="flex gap-4">
       <div className="flex flex-col gap-2">
          {images.map((img, i) => (
             <div 
               key={i} 
               onClick={() => setActive(i)}
               className={`w-16 h-16 rounded-lg overflow-hidden cursor-pointer border-2 transition-colors ${active === i ? "border-emerald-500" : "border-transparent opacity-60 hover:opacity-100"}`}
             >
                <img src={img} className="w-full h-full object-cover" />
             </div>
          ))}
       </div>
       <div className="w-64 h-64 bg-zinc-900 rounded-2xl overflow-hidden border border-white/10">
          <AnimatePresence mode="wait">
             <motion.img 
               key={active}
               src={images[active]}
               initial={{ opacity: 0, scale: 1.1 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0 }}
               transition={{ duration: 0.3 }}
               className="w-full h-full object-cover"
             />
          </AnimatePresence>
       </div>
    </div>
  );
};

// --- 8. PROMO CODE INPUT ---
const PromoInput = () => {
  const [applied, setApplied] = useState(false);
  return (
    <div className="w-full max-w-xs">
       {applied ? (
          <div className="flex justify-between items-center bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl">
             <div className="flex items-center gap-2 text-emerald-500">
                <Tag size={16} /> 
                <span className="text-sm font-bold">SAVE20 Applied</span>
             </div>
             <button onClick={() => setApplied(false)} className="text-zinc-500 hover:text-white"><X size={14} /></button>
          </div>
       ) : (
          <div className="flex bg-zinc-900 border border-white/10 rounded-xl overflow-hidden focus-within:border-white/30 transition-colors">
             <input type="text" placeholder="Promo Code" className="bg-transparent px-4 py-3 text-sm text-white outline-none w-full" />
             <button onClick={() => setApplied(true)} className="px-4 text-xs font-bold text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">
                APPLY
             </button>
          </div>
       )}
    </div>
  );
};

// --- 9. TRUST BADGES ---
const TrustBadges = () => {
  return (
    <div className="flex gap-6 text-zinc-500">
       <div className="flex flex-col items-center gap-2">
          <div className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center border border-white/5"><Truck size={18} /></div>
          <span className="text-[10px] uppercase font-bold">Free Shipping</span>
       </div>
       <div className="flex flex-col items-center gap-2">
          <div className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center border border-white/5"><ShieldCheck size={18} /></div>
          <span className="text-[10px] uppercase font-bold">2yr Warranty</span>
       </div>
       <div className="flex flex-col items-center gap-2">
          <div className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center border border-white/5"><CreditCard size={18} /></div>
          <span className="text-[10px] uppercase font-bold">Secure Pay</span>
       </div>
    </div>
  );
};

// --- 10. REVIEW SNAPSHOT ---
const ReviewSnapshot = () => {
  return (
    <div className="flex items-center gap-6 p-4 bg-zinc-900 rounded-xl border border-white/5">
       <div className="text-center">
          <div className="text-3xl font-bold text-white">4.8</div>
          <div className="flex text-yellow-500 text-xs gap-0.5 my-1">
             {[1,2,3,4,5].map(i => <Star key={i} size={12} fill="currentColor" />)}
          </div>
          <div className="text-[10px] text-zinc-500">124 Reviews</div>
       </div>
       <div className="h-10 w-[1px] bg-white/10"></div>
       <div className="flex-1 space-y-1">
          {[5, 4, 3].map((star) => (
             <div key={star} className="flex items-center gap-2 text-[10px] text-zinc-500">
                <span className="w-3">{star}</span>
                <div className="h-1.5 flex-1 bg-zinc-800 rounded-full overflow-hidden">
                   <div className="h-full bg-yellow-500" style={{ width: star === 5 ? "80%" : star === 4 ? "15%" : "5%" }}></div>
                </div>
             </div>
          ))}
       </div>
    </div>
  );
};
// --- 5. CART DRAWER (Sidebar) ---
const CartDrawer = () => {
   const [isOpen, setIsOpen] = useState(false);
   return (
      <>
         <button onClick={() => setIsOpen(true)} className="px-6 py-3 bg-zinc-800 text-white rounded-full font-bold hover:bg-zinc-700">Open Cart ({2})</button>
         <AnimatePresence>
            {isOpen && (
               <>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsOpen(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" />
                  <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }} className="fixed right-0 top-0 bottom-0 w-[400px] bg-[#0a0a0a] border-l border-white/10 z-50 flex flex-col shadow-2xl">
                     <div className="p-6 border-b border-white/10 flex justify-between items-center">
                        <h2 className="text-xl font-bold text-white">Your Cart (2)</h2>
                        <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-zinc-900 rounded-full text-zinc-400 hover:text-white"><X size={20} /></button>
                     </div>
                     <div className="flex-1 overflow-y-auto p-6 space-y-4">
                        <CartItem />
                        <CartItem />
                     </div>
                     <div className="p-6 border-t border-white/10 bg-zinc-900/50">
                        <div className="flex justify-between mb-4 text-white font-bold text-lg"><span>Total</span><span>$480.00</span></div>
                        <button className="w-full py-3 bg-emerald-500 text-black font-bold rounded-xl hover:bg-emerald-400">Checkout Now</button>
                     </div>
                  </motion.div>
               </>
            )}
         </AnimatePresence>
      </>
   );
};

// --- 6. ADDRESS CARD ---
const AddressCard = () => {
   return (
      <div className="w-full max-w-sm p-4 bg-zinc-900 border border-white/10 rounded-xl hover:border-emerald-500/50 transition-colors cursor-pointer relative group">
         <div className="flex items-start gap-4">
            <div className="p-3 bg-zinc-800 rounded-lg text-zinc-400 group-hover:text-emerald-500 transition-colors"><MapPin size={20} /></div>
            <div>
               <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-bold text-white">Home</h4>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded border border-emerald-500/20">Default</span>
               </div>
               <p className="text-zinc-400 text-sm leading-relaxed">123 Innovation Dr, Apt 4B<br/>San Francisco, CA 94103</p>
            </div>
         </div>
         <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="text-xs text-zinc-400 hover:text-white underline">Edit</button>
         </div>
      </div>
   );
};

// --- 7. COLOR SWATCHES ---
const ColorPicker = () => {
   const [selected, setSelected] = useState("black");
   const colors = [
      { id: "black", hex: "#000000", name: "Midnight" },
      { id: "white", hex: "#ffffff", name: "Cloud" },
      { id: "blue", hex: "#3b82f6", name: "Pacific" },
      { id: "green", hex: "#10b981", name: "Forest" },
   ];

   return (
      <div>
         <p className="text-xs text-zinc-500 mb-3 font-bold uppercase tracking-wider">Color: <span className="text-white">{colors.find(c => c.id === selected).name}</span></p>
         <div className="flex gap-3">
            {colors.map((c) => (
               <button 
                  key={c.id} 
                  onClick={() => setSelected(c.id)}
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${selected === c.id ? "border-emerald-500 scale-110" : "border-transparent hover:scale-105"}`}
               >
                  <div className="w-6 h-6 rounded-full border border-white/10" style={{ backgroundColor: c.hex }}></div>
               </button>
            ))}
         </div>
      </div>
   );
};

// --- 8. ORDER TIMELINE (Tracking) ---
const OrderTracking = () => {
   const steps = [
      { label: "Order Placed", date: "Oct 24", status: "completed" },
      { label: "Processing", date: "Oct 25", status: "completed" },
      { label: "Shipped", date: "Oct 26", status: "active" },
      { label: "Delivered", date: "Est. Oct 28", status: "pending" },
   ];

   return (
      <div className="w-full max-w-lg">
         <div className="flex justify-between items-center relative">
            <div className="absolute top-[14px] left-0 right-0 h-[2px] bg-zinc-800 -z-10"></div>
            {steps.map((step, i) => (
               <div key={i} className="flex flex-col items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 bg-[#0a0a0a] ${
                     step.status === "completed" ? "border-emerald-500 text-emerald-500" :
                     step.status === "active" ? "border-white text-white animate-pulse" :
                     "border-zinc-700 text-zinc-700"
                  }`}>
                     {step.status === "completed" ? <CheckCircle2 size={14} /> : <div className={`w-2 h-2 rounded-full ${step.status === "active" ? "bg-white" : "bg-zinc-700"}`} />}
                  </div>
                  <div className="text-center">
                     <p className={`text-[10px] font-bold uppercase tracking-wider ${step.status === "pending" ? "text-zinc-600" : "text-white"}`}>{step.label}</p>
                     <p className="text-[10px] text-zinc-500">{step.date}</p>
                  </div>
               </div>
            ))}
         </div>
      </div>
   );
};

// --- 9. COUNTDOWN DEAL ---
const DealTimer = () => {
   return (
      <div className="w-full max-w-md bg-gradient-to-r from-red-600 to-orange-600 rounded-xl p-4 flex items-center justify-between shadow-lg">
         <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur"><Clock size={20} className="text-white" /></div>
            <div>
               <p className="text-white font-bold text-sm uppercase">Flash Sale</p>
               <p className="text-white/80 text-xs">Ends in 04h 23m 12s</p>
            </div>
         </div>
         <button className="px-4 py-2 bg-white text-red-600 font-bold text-xs rounded-lg hover:bg-zinc-100">Shop Now</button>
      </div>
   );
};

// --- 10. FLOATING ACTION BAR (Mobile) ---
const StickyBar = () => {
   return (
      <div className="w-full max-w-sm p-4 bg-black/80 backdrop-blur-md border-t border-white/10 flex items-center gap-4">
         <div className="flex-1">
            <p className="text-white font-bold">$129.00</p>
            <p className="text-emerald-400 text-xs">In Stock</p>
         </div>
         <button className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-zinc-200">Add to Bag</button>
      </div>
   );
};

// --- 11. SIZE GUIDE MODAL TRIGGER ---
const SizeSelector = () => {
   return (
      <div>
         <div className="flex justify-between items-end mb-3">
            <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Size</p>
            <button className="text-xs text-white underline decoration-zinc-500 hover:decoration-white">Size Guide</button>
         </div>
         <div className="flex gap-2">
            {["S", "M", "L", "XL"].map(s => (
               <button key={s} className="w-10 h-10 rounded-lg border border-zinc-700 text-zinc-400 hover:border-white hover:text-white font-medium text-sm transition-all focus:bg-white focus:text-black focus:border-white">{s}</button>
            ))}
         </div>
      </div>
   );
};

// --- 12. PAYMENT METHOD ---
const PaymentMethod = () => {
   return (
      <div className="flex items-center gap-4 p-4 bg-zinc-900 border border-white/10 rounded-xl cursor-pointer hover:bg-zinc-800">
         <div className="w-12 h-8 bg-zinc-800 rounded flex items-center justify-center border border-white/5">
            <CreditCard size={16} className="text-white" />
         </div>
         <div className="flex-1">
            <p className="text-white text-sm font-medium">Visa ending in 4242</p>
            <p className="text-zinc-500 text-xs">Expires 12/28</p>
         </div>
         <div className="w-5 h-5 rounded-full border-2 border-zinc-600 flex items-center justify-center">
            <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full"></div>
         </div>
      </div>
   );
};

// --- MAIN PAGE ---
const EcommerceDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-20">
           <span className="text-green-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
             Store <span className="text-zinc-600">& Commerce.</span>
           </h1>
           <p className="text-zinc-400 text-lg max-w-2xl">
             Essential components for digital storefronts. Products, carts, and checkout flows.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <Section title="01 — Product Card (Quick Add)">
             <ProductCard />
          </Section>

          <Section title="02 — Quantity Selector">
             <QuantitySelector />
          </Section>

          <Section title="03 — Cart Item Row" className="lg:col-span-2">
             <CartItem />
          </Section>

          <Section title="04 — Order Summary (Receipt)" className="row-span-2">
             <OrderSummary />
          </Section>

          <Section title="05 — Category Tile">
             <CategoryTile />
          </Section>

          <Section title="06 — Interactive Add Button">
             <AddToCartBtn />
          </Section>

          <Section title="07 — Product Gallery" className="lg:col-span-2">
             <ProductGallery />
          </Section>

          <Section title="08 — Promo Input">
             <PromoInput />
          </Section>

          <Section title="09 — Trust Badges">
             <TrustBadges />
          </Section>

          <Section title="10 — Review Snapshot">
             <ReviewSnapshot />
          </Section>
          <Section title="06 — Cart Drawer (Click)"><CartDrawer /></Section>
          <Section title="07 — Address Card"><AddressCard /></Section>
          <Section title="08 — Color Swatches"><ColorPicker /></Section>
          <Section title="09 — Order Timeline" className="lg:col-span-2"><OrderTracking /></Section>
          <Section title="10 — Deal Timer"><DealTimer /></Section>
          <Section title="11 — Sticky Mobile Bar"><StickyBar /></Section>
          <Section title="12 — Size Selector"><SizeSelector /></Section>
          <Section title="13 — Payment Method"><PaymentMethod /></Section>

        </div>
      </div>
    </div>
  );
};

export default EcommerceDemo;