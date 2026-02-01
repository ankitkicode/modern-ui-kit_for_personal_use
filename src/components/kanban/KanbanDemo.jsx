import React, { useState, useRef, useEffect } from "react";
import { 
  motion, Reorder, useMotionValue, useTransform, 
  useDragControls, AnimatePresence 
} from "framer-motion";
import { 
  GripVertical, Plus, Trash2, CheckCircle2, Circle, 
  File, UploadCloud, X, Layout, Grip, ArrowRight,
  MoreVertical, Kanban as KanbanIcon, SplitSquareHorizontal,
  Image as ImageIcon, Music, Lock, Unlock, RefreshCw, 
  Maximize2, Minus, Palette, Sticker, Hash
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative bg-zinc-950/50 overflow-hidden flex flex-col items-center justify-center gap-6 ${className}`}>
    <h3 className="absolute top-6 left-6 text-zinc-500 text-xs font-mono uppercase tracking-widest flex items-center gap-2">
      <KanbanIcon size={12} /> {title}
    </h3>
    <div className="w-full flex items-center justify-center pt-4 relative z-10">
      {children}
    </div>
  </div>
);

// --- 1. SORTABLE TASK LIST ---
const SortableList = () => {
  const [items, setItems] = useState(["Design System", "API Integration", "Unit Tests", "Deployment"]);
  return (
    <div className="w-full max-w-sm">
       <Reorder.Group axis="y" values={items} onReorder={setItems} className="space-y-2">
          {items.map((item) => (
             <Reorder.Item key={item} value={item} whileDrag={{ scale: 1.05 }} className="bg-zinc-900 border border-white/10 p-3 rounded-xl flex items-center gap-3 cursor-grab active:cursor-grabbing">
                <GripVertical size={16} className="text-zinc-600" /><span className="text-zinc-200 text-sm">{item}</span>
             </Reorder.Item>
          ))}
       </Reorder.Group>
    </div>
  );
};

// --- 2. KANBAN CARD ---
const KanbanCard = () => (
   <motion.div drag dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }} dragElastic={0.2} whileHover={{ scale: 1.02 }} whileDrag={{ scale: 1.1, rotate: -2, zIndex: 50, cursor: "grabbing" }} className="w-64 bg-zinc-800 p-4 rounded-xl border border-white/10 shadow-xl cursor-grab">
      <div className="flex justify-between items-start mb-3"><span className="bg-blue-500/20 text-blue-400 text-[10px] font-bold px-2 py-1 rounded">DESIGN</span><MoreVertical size={16} className="text-zinc-500" /></div>
      <h4 className="text-white font-bold text-sm mb-2">Redesign Dashboard</h4>
      <div className="flex justify-between items-center"><div className="flex -space-x-2"><div className="w-6 h-6 rounded-full bg-purple-500 border-2 border-zinc-800"></div><div className="w-6 h-6 rounded-full bg-orange-500 border-2 border-zinc-800"></div></div></div>
   </motion.div>
);

// --- 3. FILE DROP ZONE ---
const FileDrop = () => {
   const [dragging, setDragging] = useState(false);
   return (
      <div onDragOver={(e) => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={(e) => { e.preventDefault(); setDragging(false); }} className="w-full max-w-sm">
         <motion.div animate={{ borderColor: dragging ? "#10b981" : "#27272a", backgroundColor: dragging ? "rgba(16, 185, 129, 0.1)" : "rgba(24, 24, 27, 0.5)", scale: dragging ? 1.02 : 1 }} className="h-48 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center transition-colors">
            <UploadCloud size={32} className={`mb-4 ${dragging ? "text-emerald-500" : "text-zinc-400"}`} /><h4 className="text-white font-bold">Drop files here</h4>
         </motion.div>
      </div>
   );
};

// --- 4. SLIDE TO CONFIRM ---
const SlideToConfirm = () => {
   const [confirmed, setConfirmed] = useState(false);
   const x = useMotionValue(0);
   return (
      <div className={`w-[260px] h-14 rounded-full border border-white/10 relative flex items-center px-1 overflow-hidden transition-colors ${confirmed ? "bg-emerald-500 border-emerald-500" : "bg-black"}`}>
         <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-zinc-500">{confirmed ? "Confirmed!" : "Slide to Pay"}</div>
         {!confirmed && <motion.div drag="x" dragConstraints={{ left: 0, right: 200 }} dragElastic={0} onDragEnd={(e, info) => { if (info.offset.x > 180) setConfirmed(true); else x.set(0); }} style={{ x }} className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg cursor-grab active:cursor-grabbing z-10"><ArrowRight size={20} className="text-black" /></motion.div>}
      </div>
   );
};

// --- 5. GRID REORDER ---
const GridReorder = () => {
   const [items, setItems] = useState([1, 2, 3, 4]);
   return (
      <div className="w-64"><Reorder.Group axis="y" values={items} onReorder={setItems} className="grid grid-cols-2 gap-3">{items.map((item) => (<Reorder.Item key={item} value={item} className="bg-zinc-900 border border-white/10 aspect-square rounded-xl flex items-center justify-center text-zinc-500 font-bold text-xl cursor-grab active:cursor-grabbing hover:bg-zinc-800 transition-colors">{item}</Reorder.Item>))}</Reorder.Group></div>
   );
};

// --- 6. FLOATING PALETTE ---
const FloatingPalette = () => (
   <div className="relative w-full h-48 bg-zinc-900/50 border border-white/10 rounded-2xl overflow-hidden">
      <motion.div drag dragConstraints={{ left: 0, right: 200, top: 0, bottom: 100 }} className="absolute top-4 left-4 flex flex-col gap-2 p-2 bg-black border border-white/10 rounded-xl shadow-2xl cursor-move">
         <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white"><Layout size={16} /></div><div className="w-8 h-8 bg-zinc-800 rounded-lg"></div>
      </motion.div>
   </div>
);

// --- 7. SWIPE ACTION ---
const SwipeItem = () => {
   const x = useMotionValue(0);
   const bg = useTransform(x, [-100, 0], ["#ef4444", "#18181b"]);
   return (
      <div className="w-full max-w-sm overflow-hidden rounded-xl border border-white/10 relative">
         <motion.div style={{ backgroundColor: bg }} className="absolute inset-0 flex items-center justify-end px-6"><Trash2 size={20} className="text-white" /></motion.div>
         <motion.div drag="x" dragConstraints={{ left: -100, right: 0 }} style={{ x }} className="bg-zinc-900 p-4 relative z-10 flex items-center gap-4 cursor-grab active:cursor-grabbing"><div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center"><File size={20} /></div><div><h4 className="text-white font-bold text-sm">Doc.pdf</h4></div></motion.div>
      </div>
   );
};

// --- 8. STACKED CARDS ---
const StackedDrag = () => (
   <div className="relative w-40 h-40 flex items-center justify-center">
      {[1, 2, 3].map((i) => (
         <motion.div key={i} drag dragSnapToOrigin style={{ zIndex: i }} className={`absolute w-32 h-40 rounded-xl shadow-xl border border-white/10 flex items-center justify-center font-bold text-2xl cursor-grab active:cursor-grabbing hover:scale-105 transition-transform ${i===3 ? "bg-white text-black" : "bg-zinc-800 text-zinc-500"}`} initial={{ rotate: (i-1) * 5, scale: 1 - (3-i)*0.05 }}>{i}</motion.div>
      ))}
   </div>
);

// --- 9. RESIZABLE SPLIT PANE ---
const ResizablePane = () => {
   const x = useMotionValue(0);
   // Map drag x (-100 to 100) to width percentage (20% to 80%)
   const widthLeft = useTransform(x, [-100, 100], ["20%", "80%"]);
   
   return (
      <div className="w-full h-40 bg-zinc-900 rounded-xl border border-white/10 flex overflow-hidden relative">
         <motion.div style={{ width: widthLeft }} className="h-full bg-zinc-800 flex items-center justify-center min-w-[20%] max-w-[80%]">
            <span className="text-xs font-bold text-zinc-500">Left</span>
         </motion.div>
         
         {/* Handle */}
         <motion.div 
            style={{ x }}
            drag="x"
            dragConstraints={{ left: -100, right: 100 }}
            dragElastic={0}
            dragMomentum={false}
            className="w-1 h-full bg-blue-500 cursor-col-resize relative z-10 flex items-center justify-center hover:w-2 transition-all active:w-2"
         >
            <div className="w-4 h-8 bg-white rounded-full flex items-center justify-center absolute shadow-lg">
               <GripVertical size={12} className="text-black" />
            </div>
         </motion.div>

         <div className="flex-1 h-full bg-black flex items-center justify-center">
            <span className="text-xs font-bold text-zinc-500">Right</span>
         </div>
      </div>
   );
};

// --- 10. DRAG CAROUSEL ---
const DragCarousel = () => {
   const containerRef = useRef(null);
   return (
      <div ref={containerRef} className="w-full overflow-hidden cursor-grab active:cursor-grabbing">
         <motion.div 
            drag="x" 
            dragConstraints={containerRef}
            className="flex gap-4 w-max px-4"
         >
            {[1, 2, 3, 4, 5].map(i => (
               <div key={i} className="w-32 h-40 bg-zinc-800 rounded-xl border border-white/10 flex items-center justify-center shadow-lg pointer-events-none select-none">
                  <span className="text-4xl font-black text-zinc-700">{i}</span>
               </div>
            ))}
         </motion.div>
      </div>
   );
};

// --- 11. BOTTOM SHEET DRAWER ---
const BottomSheet = () => {
   const [isOpen, setIsOpen] = useState(false);
   return (
      <div className="w-full h-64 bg-zinc-900 rounded-2xl border border-white/10 relative overflow-hidden flex items-center justify-center">
         <button onClick={() => setIsOpen(true)} className="px-4 py-2 bg-white text-black text-xs font-bold rounded-lg">Open Sheet</button>
         
         <motion.div 
            initial={{ y: "100%" }}
            animate={{ y: isOpen ? "20%" : "100%" }}
            transition={{ type: "spring", damping: 20 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.2}
            onDragEnd={(e, info) => { if (info.offset.y > 50) setIsOpen(false); }}
            className="absolute inset-x-0 bottom-0 h-full bg-zinc-800 rounded-t-2xl border-t border-white/10 shadow-2xl p-4 flex flex-col"
         >
            <div className="w-12 h-1 bg-zinc-600 rounded-full mx-auto mb-4 cursor-grab active:cursor-grabbing"></div>
            <h4 className="text-white font-bold text-center">Settings</h4>
            <p className="text-zinc-400 text-center text-xs mt-2">Drag down to close</p>
         </motion.div>
      </div>
   );
};

// --- 12. TRASH DROP ---
const TrashDrop = () => {
   const [deleted, setDeleted] = useState(false);
   
   if (deleted) return (
      <motion.button 
         initial={{ scale: 0 }} animate={{ scale: 1 }} 
         onClick={() => setDeleted(false)}
         className="flex items-center gap-2 text-zinc-400 hover:text-white"
      >
         <RefreshCw size={14} /> Restore Item
      </motion.button>
   );

   return (
      <div className="relative w-full h-48 flex flex-col items-center justify-between py-4">
         <motion.div 
            drag 
            dragSnapToOrigin
            whileDrag={{ scale: 0.8, opacity: 0.8 }}
            onDragEnd={(e, info) => { if (info.point.y > 300) setDeleted(true); }} // Simplified check
            className="w-24 h-24 bg-white rounded-xl flex items-center justify-center shadow-xl cursor-grab active:cursor-grabbing z-20"
         >
            <ImageIcon className="text-black" />
         </motion.div>
         
         <div className="w-full border-t border-dashed border-zinc-700 mt-auto pt-4 flex justify-center text-zinc-500">
            <div className="flex flex-col items-center gap-2">
               <Trash2 />
               <span className="text-xs">Drag here to delete</span>
            </div>
         </div>
      </div>
   );
};

// --- 13. DRAGGABLE IMAGE COMPARE ---
const DragCompare = () => {
   const x = useMotionValue(0);
   const clip = useTransform(x, [-100, 100], [0, 100]); // Percentage logic simplified
   // Better logic: width based
   const containerRef = useRef(null);
   const [width, setWidth] = useState(0);
   
   useEffect(() => { if(containerRef.current) setWidth(containerRef.current.offsetWidth / 2); }, []);

   return (
      <div ref={containerRef} className="relative w-full h-48 rounded-xl overflow-hidden cursor-ew-resize">
         <img src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=80" className="absolute inset-0 w-full h-full object-cover grayscale" />
         
         <motion.div 
            style={{ width: useTransform(x, value => width + value) }} 
            className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-white"
         >
            <img src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=80" className="absolute inset-0 w-full max-w-none h-full object-cover" style={{ width: width * 2 }} />
         </motion.div>
         
         {/* Invisible Drag Area */}
         <motion.div drag="x" dragConstraints={{ left: -width, right: width }} dragElastic={0} dragMomentum={false} style={{ x }} className="absolute inset-0 z-10" />
         
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20 mix-blend-difference text-white text-xs font-bold uppercase tracking-widest">
            Compare
         </div>
      </div>
   );
};

// --- 14. TIMELINE SCRUBBER ---
const TimelineScrubber = () => {
   const x = useMotionValue(0);
   const time = useTransform(x, [0, 250], ["00:00", "01:00"]);
   
   return (
      <div className="w-full max-w-sm">
         <div className="flex justify-between text-xs text-zinc-500 mb-2 font-mono">
            <motion.span>{time}</motion.span>
            <span>01:00</span>
         </div>
         <div className="relative h-8 bg-zinc-900 rounded-lg flex items-center px-2">
            {/* Waveform Visualization */}
            <div className="absolute inset-x-2 flex items-center gap-0.5 h-4 opacity-50">
               {[...Array(40)].map((_,i) => <div key={i} className="w-1 bg-white rounded-full" style={{ height: Math.random() * 16 + 4 }}></div>)}
            </div>
            
            {/* Scrubber Handle */}
            <motion.div 
               drag="x" 
               dragConstraints={{ left: 0, right: 250 }} 
               dragElastic={0}
               dragMomentum={false}
               style={{ x }}
               className="w-1 h-6 bg-red-500 relative z-10 cursor-grab active:cursor-grabbing"
            >
               <div className="absolute -top-1 -left-1.5 w-4 h-8 bg-red-500/20 rounded-sm"></div>
            </motion.div>
         </div>
      </div>
   );
};

// --- 15. WINDOW DRAG ---
const WindowDrag = () => {
   return (
      <div className="w-full h-48 bg-zinc-900/50 border border-white/10 rounded-2xl relative overflow-hidden">
         <motion.div 
            drag
            dragMomentum={false}
            dragConstraints={{ left: 0, right: 100, top: 0, bottom: 50 }}
            className="absolute top-4 left-4 w-48 bg-black border border-white/20 rounded-lg shadow-2xl overflow-hidden"
         >
            <div className="h-6 bg-zinc-800 border-b border-white/10 flex items-center gap-1.5 px-2 cursor-grab active:cursor-grabbing">
               <div className="w-2 h-2 rounded-full bg-red-500"></div>
               <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
               <div className="w-2 h-2 rounded-full bg-green-500"></div>
            </div>
            <div className="p-3 text-[10px] text-zinc-400 font-mono">
               $ npm install<br/>
             
            </div>
         </motion.div>
      </div>
   );
};

// --- 16. PULL TO REFRESH ---
const PullRefresh = () => {
   const y = useMotionValue(0);
   const rotate = useTransform(y, [0, 100], [0, 360]);
   
   return (
      <div className="w-full max-w-xs h-64 bg-zinc-900 rounded-xl border border-white/10 overflow-hidden relative cursor-grab active:cursor-grabbing">
         <div className="absolute top-4 w-full flex justify-center">
            <motion.div style={{ rotate, opacity: useTransform(y, [0, 50], [0, 1]) }}>
               <RefreshCw size={20} className="text-zinc-500" />
            </motion.div>
         </div>
         
         <motion.div 
            drag="y" 
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.2, bottom: 0 }}
            style={{ y }}
            className="relative bg-black h-full p-4 flex flex-col gap-3 z-10"
         >
            <div className="h-32 bg-zinc-800 rounded-lg"></div>
            <div className="h-16 bg-zinc-800 rounded-lg"></div>
         </motion.div>
      </div>
   );
};

// --- 17. SCRUBBABLE INPUT (Number) ---
const ScrubbableInput = () => {
   const [val, setVal] = useState(50);
   const x = useMotionValue(0);
   
   // Logic to map drag distance to value change
   useTransform(x, (latest) => {
      // This is a simplification; normally you'd accumulate value
      // Visual demo only
   });

   return (
      <div className="flex flex-col items-center gap-2">
         <label className="text-xs text-zinc-500 font-bold uppercase">Opactiy</label>
         <motion.div 
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.1}
            onDrag={(e, info) => setVal(prev => Math.min(100, Math.max(0, prev + info.delta.x)))}
            className="text-4xl font-black text-white cursor-ew-resize select-none active:text-blue-500 transition-colors flex items-center gap-1"
         >
            <Minus size={12} className="text-zinc-600" />
            {Math.round(val)}%
            <Maximize2 size={12} className="text-zinc-600" />
         </motion.div>
      </div>
   );
};

// --- 18. STICKER CANVAS ---
const StickerCanvas = () => {
   return (
      <div className="relative w-full h-48 bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden">
         <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none text-6xl">🎨</div>
         {[1, 2, 3].map(i => (
            <motion.div 
               key={i} 
               drag dragMomentum={false}
               className="absolute text-4xl cursor-grab active:cursor-grabbing hover:scale-125 transition-transform"
               style={{ top: 30, left: 30 + (i*60) }}
            >
               {i === 1 ? "🚀" : i === 2 ? "🔥" : "💎"}
            </motion.div>
         ))}
      </div>
   );
};

// --- 19. IPHONE LOCK SLIDER ---
const LockSlider = () => {
   const [unlocked, setUnlocked] = useState(false);
   const x = useMotionValue(0);
   
   return (
      <div className="w-64 h-16 bg-zinc-800/50 backdrop-blur rounded-full border border-white/5 relative flex items-center px-1">
         <div className={`absolute inset-0 flex items-center justify-center text-sm font-medium transition-opacity duration-300 ${unlocked ? "opacity-0" : "text-white/50 opacity-100"}`}>
            slide to unlock
         </div>
         
         {!unlocked ? (
            <motion.div 
               drag="x" dragConstraints={{ left: 0, right: 200 }} dragElastic={0} dragMomentum={false}
               onDragEnd={(e, info) => { if(info.offset.x > 180) setUnlocked(true); else x.set(0); }}
               style={{ x }}
               className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg cursor-grab active:cursor-grabbing z-10"
            >
               <ArrowRight className="text-black" />
            </motion.div>
         ) : (
            <div className="w-full flex justify-center items-center gap-2 text-white font-bold animate-pulse">
               <Unlock size={18} /> Unlocked
            </div>
         )}
      </div>
   );
};

// --- 20. COLOR PICKER SLIDER ---
const ColorPicker = () => {
   const x = useMotionValue(0);
   // Mapping x to hue rotation could be done here
   return (
      <div className="w-full max-w-sm">
         <div className="h-8 rounded-full bg-gradient-to-r from-red-500 via-green-500 to-blue-500 relative flex items-center px-1">
            <motion.div 
               drag="x" dragConstraints={{ left: 0, right: 280 }} dragElastic={0} dragMomentum={false}
               className="w-8 h-8 bg-white border-4 border-black rounded-full shadow-xl cursor-grab active:cursor-grabbing"
            />
         </div>
      </div>
   );
};

// --- MAIN PAGE ---
const KanbanDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
           <span className="text-pink-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">Drag <span className="text-zinc-600">& Drop.</span></h1>
           <p className="text-zinc-400 text-lg max-w-2xl">Kanban boards, sortable lists, and interactive physics.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           <Section title="01 — Sortable List" className="row-span-2"><SortableList /></Section>
           <Section title="02 — Kanban Card"><KanbanCard /></Section>
           <Section title="03 — File Drop Zone"><FileDrop /></Section>
           <Section title="04 — Slide to Confirm"><SlideToConfirm /></Section>
           <Section title="05 — Grid Reorder"><GridReorder /></Section>
           <Section title="06 — Floating Palette"><FloatingPalette /></Section>
           <Section title="07 — Swipe Action"><SwipeItem /></Section>
           <Section title="08 — Stacked Cards"><StackedDrag /></Section>
           <Section title="09 — Resizable Pane"><ResizablePane /></Section>
           <Section title="10 — Drag Carousel"><DragCarousel /></Section>
           <Section title="11 — Bottom Sheet"><BottomSheet /></Section>
           <Section title="12 — Trash Drop" className="row-span-2"><TrashDrop /></Section>
           <Section title="13 — Drag Compare"><DragCompare /></Section>
           <Section title="14 — Timeline Scrubber"><TimelineScrubber /></Section>
           <Section title="15 — Window Drag"><WindowDrag /></Section>
           <Section title="16 — Pull to Refresh"><PullRefresh /></Section>
           <Section title="17 — Scrubbable Number"><ScrubbableInput /></Section>
           <Section title="18 — Sticker Canvas"><StickerCanvas /></Section>
           <Section title="19 — Unlock Slider"><LockSlider /></Section>
           <Section title="20 — Color Picker"><ColorPicker /></Section>
        </div>
      </div>
    </div>
  );
};

export default KanbanDemo;