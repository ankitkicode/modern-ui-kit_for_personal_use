import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  TrendingUp, TrendingDown, Bell, Search, Menu, 
  Wallet, PieChart, ArrowUpRight, ArrowDownLeft, 
  RefreshCw, Clock, ChevronDown, Bitcoin, DollarSign,
  Activity, Star, Settings
} from "lucide-react";

// --- 1. LIVE TICKER BAR ---
const TickerBar = () => {
  const tickers = [
    { pair: "BTC/USD", price: "43,210.50", change: "+2.4%", up: true },
    { pair: "ETH/USD", price: "2,245.12", change: "+1.8%", up: true },
    { pair: "SOL/USD", price: "98.45", change: "-0.5%", up: false },
    { pair: "ADA/USD", price: "0.54", change: "+0.2%", up: true },
    { pair: "XRP/USD", price: "0.62", change: "-1.1%", up: false },
  ];

  return (
    <div className="h-10 bg-[#0B0E11] border-b border-white/5 flex items-center overflow-hidden whitespace-nowrap">
      <div className="flex animate-marquee">
        {[...tickers, ...tickers, ...tickers].map((t, i) => (
          <div key={i} className="flex items-center gap-2 px-6 border-r border-white/5 text-xs font-mono">
            <span className="font-bold text-zinc-300">{t.pair}</span>
            <span className={t.up ? "text-emerald-400" : "text-red-400"}>{t.price}</span>
            <span className={t.up ? "text-emerald-400" : "text-red-400"}>{t.change}</span>
          </div>
        ))}
      </div>
      <style jsx>{`
        .animate-marquee { animation: marquee 30s linear infinite; }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-100%); } }
      `}</style>
    </div>
  );
};

// --- 2. ASSET LIST (Left Sidebar) ---
const AssetSidebar = () => {
  const assets = [
    { name: "Bitcoin", symbol: "BTC", price: "$43,210", change: "+2.4%", vol: "24B" },
    { name: "Ethereum", symbol: "ETH", price: "$2,245", change: "+1.8%", vol: "12B" },
    { name: "Solana", symbol: "SOL", price: "$98.45", change: "-3.2%", vol: "4B" },
    { name: "Cardano", symbol: "ADA", price: "$0.54", change: "+0.5%", vol: "800M" },
    { name: "Ripple", symbol: "XRP", price: "$0.62", change: "-1.1%", vol: "1.2B" },
    { name: "Polkadot", symbol: "DOT", price: "$7.20", change: "+4.1%", vol: "600M" },
  ];

  return (
    <div className="w-72 bg-[#101418] border-r border-white/5 flex flex-col hidden lg:flex">
      <div className="p-4 border-b border-white/5">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input type="text" placeholder="Search markets" className="w-full bg-[#0B0E11] border border-white/10 rounded-lg pl-9 pr-4 py-2 text-xs text-white outline-none focus:border-emerald-500/50" />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="flex text-[10px] text-zinc-500 px-4 py-2 uppercase tracking-wider">
          <span className="w-1/2">Asset</span>
          <span className="w-1/4 text-right">Price</span>
          <span className="w-1/4 text-right">Change</span>
        </div>
        {assets.map((asset, i) => (
          <div key={i} className="flex items-center px-4 py-3 hover:bg-white/5 cursor-pointer transition-colors border-b border-white/5 group">
            <div className="w-1/2 flex items-center gap-3">
              <div className="w-1 h-8 bg-emerald-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div>
                <span className="block text-white font-bold text-sm">{asset.symbol}</span>
                <span className="block text-zinc-500 text-xs">{asset.vol} Vol</span>
              </div>
            </div>
            <div className="w-1/2 text-right">
              <span className="block text-white font-mono text-sm">{asset.price}</span>
              <span className={`block text-xs ${asset.change.startsWith("+") ? "text-emerald-400" : "text-red-400"}`}>{asset.change}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- 3. CUSTOM CANDLESTICK CHART (SVG) ---
const TradingChart = () => {
  // Creating fake candle data for visuals
  const candles = Array.from({ length: 40 }).map((_, i) => {
    const height = Math.random() * 80 + 20;
    const y = Math.random() * (200 - height);
    const isGreen = Math.random() > 0.45;
    return { height, y, isGreen };
  });

  return (
    <div className="flex-1 bg-[#0B0E11] flex flex-col min-h-[400px]">
      {/* Chart Header */}
      <div className="h-14 border-b border-white/5 flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold"><Bitcoin size={18} /></div>
            <h2 className="text-xl font-bold text-white">BTC/USD</h2>
          </div>
          <span className="text-2xl font-mono text-emerald-400 font-bold">$43,210.50</span>
          <span className="text-xs text-zinc-400">24h High: 44,100</span>
          <span className="text-xs text-zinc-400">24h Low: 42,800</span>
        </div>
        <div className="flex gap-2">
          {["1H", "4H", "1D", "1W"].map((t) => (
            <button key={t} className={`px-3 py-1 text-xs font-bold rounded ${t === "1H" ? "bg-white/10 text-white" : "text-zinc-500 hover:text-white"}`}>{t}</button>
          ))}
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="flex-1 relative p-6 overflow-hidden">
        {/* Grid */}
        <div className="absolute inset-0 flex flex-col justify-between p-6 pointer-events-none">
           {[...Array(6)].map((_, i) => <div key={i} className="w-full h-px bg-white/5"></div>)}
        </div>
        
        {/* Candles */}
        <div className="w-full h-full flex items-end justify-between gap-1">
           {candles.map((c, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{ duration: 0.5, delay: i * 0.02 }}
                className="flex-1 relative flex justify-center"
                style={{ height: "100%" }}
              >
                 {/* Wick */}
                 <div className={`w-[1px] absolute top-[${c.y - 10}px] h-[${c.height + 20}px] ${c.isGreen ? "bg-emerald-500" : "bg-red-500"}`} style={{ top: `${c.y - 10}px`, height: `${c.height + 20}px` }}></div>
                 {/* Body */}
                 <div 
                    className={`w-full ${c.isGreen ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]" : "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.3)]"}`}
                    style={{ 
                        height: `${c.height}px`, 
                        marginTop: `${c.y}px`,
                        borderRadius: '2px'
                    }}
                 />
              </motion.div>
           ))}
        </div>
        
        {/* Current Price Line */}
        <div className="absolute top-[30%] left-0 right-0 h-px bg-emerald-500 border-b border-dashed border-emerald-500 opacity-50">
           <div className="absolute right-0 -top-3 bg-emerald-500 text-black text-[10px] font-bold px-2 py-0.5">43,210.50</div>
        </div>
      </div>
    </div>
  );
};

// --- 4. ORDER BOOK (Right Sidebar) ---
const OrderBook = () => {
  // Fake Order Data
  const sells = Array.from({ length: 8 }).map((_, i) => ({
    price: (43220 + i * 5).toFixed(2),
    amount: (Math.random() * 2).toFixed(4),
    total: (Math.random() * 50000).toFixed(2)
  })).reverse();

  const buys = Array.from({ length: 8 }).map((_, i) => ({
    price: (43200 - i * 5).toFixed(2),
    amount: (Math.random() * 2).toFixed(4),
    total: (Math.random() * 50000).toFixed(2)
  }));

  return (
    <div className="w-80 bg-[#101418] border-l border-white/5 flex flex-col hidden xl:flex">
      <div className="p-4 border-b border-white/5 flex justify-between items-center">
        <h3 className="text-white font-bold text-sm">Order Book</h3>
        <MoreOptions />
      </div>
      
      <div className="flex-1 font-mono text-xs overflow-y-auto">
        <div className="grid grid-cols-3 px-4 py-2 text-zinc-500 uppercase text-[10px]">
           <span>Price</span><span>Amount</span><span className="text-right">Total</span>
        </div>
        
        {/* Sells (Red) */}
        <div className="flex flex-col gap-1 pb-2 border-b border-white/5">
           {sells.map((o, i) => (
              <div key={i} className="grid grid-cols-3 px-4 hover:bg-white/5 cursor-pointer relative">
                 <div className="absolute inset-0 bg-red-500/10" style={{ width: `${Math.random() * 100}%` }}></div>
                 <span className="text-red-400 relative z-10">{o.price}</span>
                 <span className="text-zinc-300 relative z-10">{o.amount}</span>
                 <span className="text-zinc-500 text-right relative z-10">{o.total}</span>
              </div>
           ))}
        </div>

        <div className="py-2 flex items-center justify-center gap-2 border-b border-white/5">
           <span className="text-lg font-bold text-emerald-400">43,210.50</span>
           <ArrowUpRight size={16} className="text-emerald-400" />
        </div>

        {/* Buys (Green) */}
        <div className="flex flex-col gap-1 pt-2">
           {buys.map((o, i) => (
              <div key={i} className="grid grid-cols-3 px-4 hover:bg-white/5 cursor-pointer relative">
                 <div className="absolute inset-0 bg-emerald-500/10" style={{ width: `${Math.random() * 100}%` }}></div>
                 <span className="text-emerald-400 relative z-10">{o.price}</span>
                 <span className="text-zinc-300 relative z-10">{o.amount}</span>
                 <span className="text-zinc-500 text-right relative z-10">{o.total}</span>
              </div>
           ))}
        </div>
      </div>

      {/* Trade Panel (Bottom Right) */}
      <div className="p-4 border-t border-white/5 bg-[#0B0E11]">
         <div className="flex gap-2 mb-4 bg-zinc-900 p-1 rounded-lg">
            <button className="flex-1 py-1.5 bg-emerald-500 text-black font-bold text-xs rounded shadow">Buy</button>
            <button className="flex-1 py-1.5 text-zinc-400 hover:text-white font-bold text-xs rounded">Sell</button>
         </div>
         <div className="space-y-3">
            <div className="flex justify-between text-xs text-zinc-400"><span>Avail:</span> <span className="text-white">12,400 USD</span></div>
            <div className="bg-zinc-900 border border-white/10 rounded px-3 py-2 flex justify-between items-center">
               <span className="text-xs text-zinc-500 uppercase">Limit</span>
               <span className="text-sm font-mono text-white">43,210.50</span>
            </div>
            <div className="bg-zinc-900 border border-white/10 rounded px-3 py-2 flex justify-between items-center">
               <span className="text-xs text-zinc-500 uppercase">Amount</span>
               <span className="text-sm font-mono text-white">0.5 BTC</span>
            </div>
            <button className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded transition-colors shadow-[0_0_15px_rgba(16,185,129,0.4)]">
               Buy BTC
            </button>
         </div>
      </div>
    </div>
  );
};

const MoreOptions = () => <div className="text-zinc-500"><Menu size={16} /></div>;

// --- 5. PORTFOLIO BAR (Bottom) ---
const PortfolioBar = () => {
   return (
      <div className="h-16 bg-[#101418] border-t border-white/5 flex items-center justify-between px-6 sticky bottom-0 z-20">
         <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center text-indigo-400"><Wallet size={20} /></div>
               <div>
                  <p className="text-xs text-zinc-500 uppercase tracking-wider">Est. Value</p>
                  <p className="text-white font-mono font-bold">≈ $145,230.00</p>
               </div>
            </div>
            <div className="h-8 w-px bg-white/10"></div>
            <div className="flex gap-6">
               <div><p className="text-[10px] text-zinc-500 uppercase">PnL (Today)</p><p className="text-emerald-400 font-mono text-sm font-bold">+$2,400.50</p></div>
               <div><p className="text-[10px] text-zinc-500 uppercase">Open Orders</p><p className="text-white font-mono text-sm font-bold">4 Active</p></div>
            </div>
         </div>
         <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="text-xs text-emerald-500 font-bold uppercase tracking-widest">System Operational</span>
         </div>
      </div>
   );
};

// --- MAIN PAGE ---
const DashboardTwo = () => {
  return (
    <div className="flex flex-col h-screen bg-black text-zinc-200 font-sans overflow-hidden">
      <TickerBar />
      
      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
         <AssetSidebar />
         
         {/* Center Content */}
         <div className="flex-1 flex flex-col min-w-0">
            <TradingChart />
            
            {/* Recent Trades Table (Below Chart) */}
            <div className="h-64 bg-[#0B0E11] border-t border-white/5 p-4 overflow-y-auto hidden md:block">
               <h4 className="text-white font-bold text-xs mb-3 flex items-center gap-2"><Activity size={14} /> Market Trades</h4>
               <table className="w-full text-left text-[11px]">
                  <thead className="text-zinc-500 uppercase">
                     <tr><th>Time</th><th>Type</th><th>Price</th><th>Amount</th><th>Total</th></tr>
                  </thead>
                  <tbody className="font-mono text-zinc-300">
                     {[...Array(5)].map((_,i) => (
                        <tr key={i} className="border-b border-white/5 hover:bg-white/5">
                           <td className="py-2">12:4{i}:02</td>
                           <td className={i%2===0 ? "text-emerald-400" : "text-red-400"}>{i%2===0 ? "BUY" : "SELL"}</td>
                           <td>43,210.50</td>
                           <td>0.0452</td>
                           <td className="text-zinc-500">1,950.22</td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </div>

         <OrderBook />
      </div>

      <PortfolioBar />
    </div>
  );
};

export default DashboardTwo;