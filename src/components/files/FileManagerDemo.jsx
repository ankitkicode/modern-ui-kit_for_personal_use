import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Folder, File, Image as ImageIcon, Music, Video, 
  MoreVertical, Grid, List, Search, UploadCloud, 
  ChevronRight, HardDrive, Download, Trash2, Share2, 
  X, Check, Clock, Star, Filter, Eye
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative bg-zinc-950/50 overflow-hidden flex flex-col items-center justify-center gap-6 ${className}`}>
    <h3 className="absolute top-6 left-6 text-zinc-500 text-xs font-mono uppercase tracking-widest flex items-center gap-2">
      <Folder size={12} /> {title}
    </h3>
    <div className="w-full flex items-center justify-center pt-4">
      {children}
    </div>
  </div>
);

const getFileIcon = (type) => {
  switch(type) {
    case 'image': return <ImageIcon size={24} className="text-purple-500" />;
    case 'video': return <Video size={24} className="text-red-500" />;
    case 'audio': return <Music size={24} className="text-yellow-500" />;
    case 'folder': return <Folder size={24} className="text-blue-500 fill-blue-500/20" />;
    default: return <File size={24} className="text-zinc-400" />;
  }
};

// --- 1. FILE CARD (Grid View) ---
const FileCard = () => {
  return (
    <div className="group w-40 p-3 bg-zinc-900 border border-white/10 rounded-2xl hover:bg-zinc-800 transition-colors cursor-pointer relative">
       <div className="aspect-square bg-black/50 rounded-xl mb-3 flex items-center justify-center relative overflow-hidden">
          {/* Preview Image */}
          <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=200" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
             <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-lg">
                <Check size={14} className="text-black" />
             </div>
          </div>
       </div>
       <div className="flex justify-between items-start">
          <div>
             <h4 className="text-white text-sm font-bold truncate w-28">Design_System_v2.fig</h4>
             <p className="text-zinc-500 text-[10px]">24 MB • 2m ago</p>
          </div>
          <button className="text-zinc-500 hover:text-white"><MoreVertical size={14} /></button>
       </div>
    </div>
  );
};

// --- 2. FILE ROW (List View) ---
const FileRow = () => {
  return (
    <div className="w-full flex items-center gap-4 p-3 bg-zinc-900 border border-white/10 rounded-xl hover:bg-zinc-800 transition-colors group cursor-pointer">
       <div className="w-10 h-10 bg-black/50 rounded-lg flex items-center justify-center shrink-0">
          <File size={20} className="text-blue-400" />
       </div>
       <div className="flex-1 min-w-0">
          <h4 className="text-white text-sm font-bold truncate">Quarterly_Report_2025.pdf</h4>
          <p className="text-zinc-500 text-xs">Updated by Alex</p>
       </div>
       <div className="hidden sm:block text-zinc-500 text-xs font-mono">1.2 MB</div>
       <div className="hidden sm:block text-zinc-500 text-xs">Oct 24</div>
       <div className="opacity-0 group-hover:opacity-100 flex gap-2">
          <button className="p-2 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-white"><Download size={14} /></button>
          <button className="p-2 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-white"><Share2 size={14} /></button>
       </div>
    </div>
  );
};

// --- 3. DRAG & DROP ZONE ---
const DropZone = () => {
   const [dragging, setDragging] = useState(false);
   
   return (
      <div 
         onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
         onDragLeave={() => setDragging(false)}
         onDrop={(e) => { e.preventDefault(); setDragging(false); }}
         className={`w-full h-48 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center transition-all duration-300 ${
            dragging 
            ? "border-emerald-500 bg-emerald-500/10 scale-[1.02]" 
            : "border-zinc-700 bg-zinc-900/50 hover:bg-zinc-900 hover:border-zinc-500"
         }`}
      >
         <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors ${dragging ? "bg-emerald-500 text-black" : "bg-zinc-800 text-zinc-400"}`}>
            <UploadCloud size={32} />
         </div>
         <h4 className="text-white font-bold mb-1">Drag files to upload</h4>
         <p className="text-zinc-500 text-xs">or <span className="text-emerald-500 cursor-pointer hover:underline">browse</span> from your computer</p>
      </div>
   );
};

// --- 4. STORAGE METER (Detailed) ---
const StorageMeter = () => {
   return (
      <div className="w-full max-w-xs bg-zinc-900 border border-white/10 rounded-2xl p-5">
         <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-500/20 text-blue-500 rounded-lg flex items-center justify-center">
               <HardDrive size={20} />
            </div>
            <div>
               <h4 className="text-white font-bold text-sm">Cloud Storage</h4>
               <p className="text-zinc-500 text-xs">75% Used</p>
            </div>
         </div>
         
         <div className="h-2 w-full bg-black rounded-full overflow-hidden flex mb-4">
            <div className="h-full bg-purple-500 w-[40%]"></div>
            <div className="h-full bg-blue-500 w-[25%]"></div>
            <div className="h-full bg-yellow-500 w-[10%]"></div>
         </div>
         
         <div className="space-y-2">
            <div className="flex justify-between text-xs">
               <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-purple-500"></div><span className="text-zinc-400">Media</span></div>
               <span className="text-white">40 GB</span>
            </div>
            <div className="flex justify-between text-xs">
               <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500"></div><span className="text-zinc-400">Docs</span></div>
               <span className="text-white">25 GB</span>
            </div>
         </div>
      </div>
   );
};

// --- 5. BREADCRUMB NAVIGATION ---
const Breadcrumb = () => {
   return (
      <div className="flex items-center gap-2 text-sm bg-zinc-900 border border-white/10 px-4 py-2 rounded-lg w-fit">
         <span className="text-zinc-500 hover:text-white cursor-pointer transition-colors flex items-center gap-1"><HardDrive size={12} /> Home</span>
         <ChevronRight size={12} className="text-zinc-600" />
         <span className="text-zinc-500 hover:text-white cursor-pointer transition-colors">Projects</span>
         <ChevronRight size={12} className="text-zinc-600" />
         <span className="text-zinc-500 hover:text-white cursor-pointer transition-colors">Marketing</span>
         <ChevronRight size={12} className="text-zinc-600" />
         <span className="text-white font-bold bg-white/10 px-2 py-0.5 rounded">Q4 Assets</span>
      </div>
   );
};

// --- 6. UPLOAD PROGRESS (Floating) ---
const UploadProgress = () => {
   const [minimized, setMinimized] = useState(false);
   
   return (
      <motion.div 
         layout
         className={`w-72 bg-zinc-900 border border-white/10 rounded-xl overflow-hidden shadow-2xl ${minimized ? "h-12" : "h-auto"}`}
      >
         <div className="bg-zinc-800 p-3 flex justify-between items-center cursor-pointer" onClick={() => setMinimized(!minimized)}>
            <span className="text-xs font-bold text-white">Uploading 3 items...</span>
            <div className="flex gap-2">
               <ChevronRight size={14} className={`text-zinc-400 transition-transform ${minimized ? "" : "rotate-90"}`} />
            </div>
         </div>
         
         {!minimized && (
            <div className="p-3 space-y-3">
               {[1, 2, 3].map(i => (
                  <div key={i} className="flex items-center gap-3">
                     <File size={16} className="text-zinc-500" />
                     <div className="flex-1">
                        <div className="flex justify-between text-[10px] text-zinc-400 mb-1">
                           <span>image_{i}.png</span>
                           <span>{i === 3 ? "Waiting..." : i*30 + "%"}</span>
                        </div>
                        <div className="h-1 bg-black rounded-full overflow-hidden">
                           <div className="h-full bg-emerald-500" style={{ width: i === 3 ? "0%" : `${i*30}%` }}></div>
                        </div>
                     </div>
                     <button className="text-zinc-600 hover:text-white"><X size={12} /></button>
                  </div>
               ))}
            </div>
         )}
      </motion.div>
   );
};

// --- 7. VIEW TOGGLE (Segmented) ---
const ViewToggle = () => {
   const [view, setView] = useState("grid");
   return (
      <div className="flex bg-zinc-900 p-1 rounded-lg border border-white/10">
         <button 
            onClick={() => setView("grid")}
            className={`p-2 rounded-md transition-all ${view === "grid" ? "bg-zinc-700 text-white shadow-sm" : "text-zinc-500 hover:text-white"}`}
         >
            <Grid size={16} />
         </button>
         <button 
            onClick={() => setView("list")}
            className={`p-2 rounded-md transition-all ${view === "list" ? "bg-zinc-700 text-white shadow-sm" : "text-zinc-500 hover:text-white"}`}
         >
            <List size={16} />
         </button>
      </div>
   );
};

// --- 8. FILE PREVIEW MODAL ---
const FilePreview = () => {
   return (
      <div className="w-80 bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
         <div className="h-48 bg-black/50 relative flex items-center justify-center">
            <img src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=400" className="w-full h-full object-cover opacity-60" />
            <button className="absolute top-2 right-2 p-1.5 bg-black/50 rounded-full text-white hover:bg-white hover:text-black transition-colors">
               <X size={14} />
            </button>
         </div>
         <div className="p-4">
            <h3 className="text-white font-bold mb-1 truncate">Neon_City_Concept.jpg</h3>
            <p className="text-zinc-500 text-xs mb-4">4.2 MB • 4000x3000px</p>
            <div className="grid grid-cols-2 gap-2">
               <button className="flex items-center justify-center gap-2 bg-white text-black py-2 rounded-lg text-xs font-bold hover:bg-zinc-200">
                  <Download size={14} /> Download
               </button>
               <button className="flex items-center justify-center gap-2 bg-zinc-800 text-white py-2 rounded-lg text-xs font-bold hover:bg-zinc-700">
                  <Share2 size={14} /> Share
               </button>
            </div>
         </div>
      </div>
   );
};

// --- 9. FOLDER TREE (Sidebar) ---
const FolderTree = () => {
   const [expanded, setExpanded] = useState(true);
   return (
      <div className="w-full max-w-xs bg-zinc-900 border border-white/10 rounded-xl p-2 text-sm">
         <div className="mb-2 px-2 text-xs font-bold text-zinc-500 uppercase tracking-wider">My Drive</div>
         <div className="space-y-0.5">
            <div 
               onClick={() => setExpanded(!expanded)}
               className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-white/5 cursor-pointer text-zinc-300 hover:text-white"
            >
               <ChevronRight size={14} className={`transition-transform ${expanded ? "rotate-90" : ""}`} />
               <Folder size={16} className="text-blue-400" />
               <span>Design Assets</span>
            </div>
            
            <AnimatePresence>
               {expanded && (
                  <motion.div 
                     initial={{ height: 0, opacity: 0 }} 
                     animate={{ height: "auto", opacity: 1 }} 
                     exit={{ height: 0, opacity: 0 }}
                     className="overflow-hidden pl-6 space-y-0.5"
                  >
                     {["Icons", "Images", "Fonts"].map(item => (
                        <div key={item} className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-white/5 cursor-pointer text-zinc-400 hover:text-white">
                           <Folder size={14} className="text-zinc-600" />
                           <span>{item}</span>
                        </div>
                     ))}
                  </motion.div>
               )}
            </AnimatePresence>
            
            <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-white/5 cursor-pointer text-zinc-300 hover:text-white">
               <ChevronRight size={14} />
               <Folder size={16} className="text-emerald-400" />
               <span>Documents</span>
            </div>
         </div>
      </div>
   );
};

// --- 10. RECENT FILES (Carousel) ---
const RecentFiles = () => {
   return (
      <div className="flex gap-3 overflow-x-auto pb-2 w-full max-w-md no-scrollbar">
         {[1, 2, 3].map(i => (
            <div key={i} className="flex-none w-32 p-3 bg-zinc-900 border border-white/10 rounded-xl flex flex-col gap-2 hover:bg-zinc-800 cursor-pointer">
               <div className="flex justify-between">
                  <div className="w-8 h-8 rounded bg-blue-500/20 text-blue-400 flex items-center justify-center">
                     <File size={16} />
                  </div>
                  <Clock size={12} className="text-zinc-600" />
               </div>
               <div>
                  <h4 className="text-white text-xs font-bold truncate">Briefing_{i}.docx</h4>
                  <p className="text-zinc-500 text-[10px]">Opened 2h ago</p>
               </div>
            </div>
         ))}
      </div>
   );
};

// --- 11. MULTI-SELECT BAR ---
const MultiSelectBar = () => {
   return (
      <div className="flex items-center gap-4 bg-emerald-500 text-black px-6 py-3 rounded-full font-bold text-sm shadow-xl shadow-emerald-500/20">
         <span>3 items selected</span>
         <div className="h-4 w-px bg-black/20"></div>
         <div className="flex gap-4">
            <button className="hover:opacity-70 flex items-center gap-1"><Download size={16} /> Download</button>
            <button className="hover:opacity-70 flex items-center gap-1"><Share2 size={16} /> Share</button>
            <button className="hover:opacity-70 flex items-center gap-1"><Trash2 size={16} /> Delete</button>
         </div>
         <button className="ml-2 hover:bg-black/10 p-1 rounded-full"><X size={16} /></button>
      </div>
   );
};

// --- 12. SEARCH & FILTER ---
const SearchBar = () => {
   return (
      <div className="flex gap-2 w-full max-w-sm">
         <div className="flex-1 flex items-center gap-2 bg-zinc-900 border border-white/10 rounded-xl px-3 py-2.5 focus-within:border-white/30 transition-colors">
            <Search size={16} className="text-zinc-500" />
            <input type="text" placeholder="Search files..." className="bg-transparent outline-none text-sm text-white w-full placeholder:text-zinc-600" />
         </div>
         <button className="p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors">
            <Filter size={18} />
         </button>
      </div>
   );
};

// --- MAIN PAGE ---
const FileManagerDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
           <span className="text-blue-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">File <span className="text-zinc-600">& Asset UI.</span></h1>
           <p className="text-zinc-400 text-lg max-w-2xl">Management interfaces for digital assets. Uploads, previews, and organization.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           <Section title="01 — File Card (Grid)"><FileCard /></Section>
           <Section title="02 — File Row (List)" className="lg:col-span-2"><FileRow /></Section>
           <Section title="03 — Drag & Drop Zone" className="lg:col-span-2"><DropZone /></Section>
           <Section title="04 — Storage Meter"><StorageMeter /></Section>
           <Section title="05 — Breadcrumb"><Breadcrumb /></Section>
           <Section title="06 — Upload Progress"><UploadProgress /></Section>
           <Section title="07 — View Toggle"><ViewToggle /></Section>
           <Section title="08 — Preview Modal"><FilePreview /></Section>
           <Section title="09 — Folder Tree"><FolderTree /></Section>
           <Section title="10 — Recent Files"><RecentFiles /></Section>
           <Section title="11 — Action Bar" className="lg:col-span-2"><MultiSelectBar /></Section>
           <Section title="12 — Search Filter"><SearchBar /></Section>
        </div>
      </div>
    </div>
  );
};

export default FileManagerDemo;