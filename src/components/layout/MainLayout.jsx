import React, { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LayoutDashboard, 
  Layers, 
  Component, 
  ChevronRight, 
  ChevronLeft, 
  Home, 
  Monitor, 
  Zap, 
  Hexagon, 
  Feather, 
  Gamepad2,
  Menu,
  Search
} from "lucide-react";

// --- NAVIGATION DATA ---
const navItems = [
  { title: "Overview", path: "/", icon: Home },
  { 
    title: "Landing Pages", 
    icon: Layers,
    children: [
      { title: "SaaS Starter", path: "/landing1", icon: Monitor },
      { title: "AI Future", path: "/landing2", icon: Zap },
      { title: "Web3 / Crypto", path: "/landing3", icon: Hexagon },
      { title: "Swiss Agency", path: "/landing4", icon: Feather },
      { title: "Esports Gaming", path: "/landing5", icon: Gamepad2 },
    ]
  },
  { 
    title: "Components", 
    icon: Component, 
    path: "/components", // Future placeholder
    children: [
      { title: "Buttons (Coming Soon)", path: "#", icon: ChevronRight },
      { title: "Cards (Coming Soon)", path: "#", icon: ChevronRight },
    ]
  }
];

const SidebarItem = ({ item, isCollapsed, isActive, onClick }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  return (
    <div className="mb-1">
      <button 
        onClick={() => {
          if (hasChildren) setIsExpanded(!isExpanded);
          if (item.path && !hasChildren) onClick(item.path);
        }}
        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group ${
          isActive ? "bg-white/10 text-white" : "text-zinc-400 hover:text-white hover:bg-white/5"
        }`}
      >
        <item.icon size={20} className={isActive ? "text-blue-400" : "text-zinc-500 group-hover:text-white"} />
        
        {!isCollapsed && (
          <div className="flex-1 flex justify-between items-center overflow-hidden whitespace-nowrap">
            <span className="text-sm font-medium">{item.title}</span>
            {hasChildren && (
              <ChevronRight size={14} className={`transition-transform duration-200 ${isExpanded ? "rotate-90" : ""}`} />
            )}
          </div>
        )}
      </button>

      {/* Submenu */}
      <AnimatePresence>
        {!isCollapsed && hasChildren && isExpanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden ml-4 pl-2 border-l border-white/10"
          >
            {item.children.map((child, i) => (
              <button
                key={i}
                onClick={() => onClick(child.path)}
                className="w-full flex items-center gap-3 px-3 py-2 text-sm text-zinc-500 hover:text-white transition-colors text-left"
              >
                {child.icon && <child.icon size={14} />}
                <span>{child.title}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MainLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path) => {
    if (path !== "#") navigate(path);
  };

  return (
    <div className="flex h-screen bg-[#050505] text-white overflow-hidden font-sans">
      
      {/* --- SIDEBAR --- */}
      <motion.aside 
        initial={{ width: 260 }}
        animate={{ width: isCollapsed ? 80 : 260 }}
        className="h-full border-r border-white/10 flex flex-col bg-[#0a0a0a] z-50 shadow-2xl relative"
      >
        {/* Brand Area */}
        <div className="h-16 flex items-center px-6 border-b border-white/10 gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <LayoutDashboard size={18} className="text-white" />
          </div>
          {!isCollapsed && (
            <motion.span 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="font-bold text-lg tracking-tight"
            >
              UI_Library
            </motion.span>
          )}
        </div>

        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          {navItems.map((item, index) => (
            <SidebarItem 
              key={index} 
              item={item} 
              isCollapsed={isCollapsed}
              isActive={location.pathname === item.path}
              onClick={handleNavigation}
            />
          ))}
        </div>

        {/* User / Footer Area */}
        <div className="p-4 border-t border-white/10">
           <button 
             onClick={() => setIsCollapsed(!isCollapsed)}
             className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-white/5 text-zinc-500 hover:text-white transition-colors"
           >
             {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
           </button>
        </div>
      </motion.aside>

      {/* --- MAIN CONTENT AREA --- */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Page Content Scroll Area */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden pt-16 bg-[#050505] scroll-smooth">
           <Outlet />
        </main>

      </div>

    </div>
  );
};

export default MainLayout;