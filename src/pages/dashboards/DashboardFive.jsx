import React from "react";
import { motion } from "framer-motion";
import { 
  ShoppingBag, Users, BarChart3, Package, Settings, 
  Search, Bell, Plus, MoreHorizontal, ArrowUpRight, 
  CreditCard, Truck, AlertCircle, CheckCircle2, XCircle,
  Calendar, Download, Filter
} from "lucide-react";

// --- MOCK DATA ---
const orders = [
  { id: "#ORD-7752", product: "Nike Air Max 90", customer: "Michael Jordan", date: "Just now", amount: "$145.00", status: "Paid", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&q=80" },
  { id: "#ORD-7751", product: "Sony WH-1000XM5", customer: "Elon Musk", date: "2 min ago", amount: "$348.00", status: "Processing", img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=100&q=80" },
  { id: "#ORD-7750", product: "MacBook Pro 16", customer: "Tim Cook", date: "15 min ago", amount: "$2,499.00", status: "Shipped", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca4?w=100&q=80" },
  { id: "#ORD-7749", product: "PlayStation 5", customer: "Mark Z", date: "1 hour ago", amount: "$499.00", status: "Paid", img: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=100&q=80" },
  { id: "#ORD-7748", product: "Herman Miller Chair", customer: "Jony Ive", date: "3 hours ago", amount: "$1,250.00", status: "Refunded", img: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=100&q=80" },
];

const topProducts = [
  { name: "Mechanical Keyboard", sales: 1240, stock: 45, price: "$120", trend: "+12%" },
  { name: "Wireless Mouse", sales: 850, stock: 120, price: "$85", trend: "+5%" },
  { name: "4K Monitor", sales: 640, stock: 12, price: "$450", trend: "+8%" },
  { name: "USB-C Hub", sales: 420, stock: 200, price: "$45", trend: "-2%" },
];

// --- 1. SIDEBAR ---
const Sidebar = () => {
  const links = [
    { icon: BarChart3, label: "Dashboard", active: true },
    { icon: ShoppingBag, label: "Orders", active: false, badge: 3 },
    { icon: Package, label: "Products", active: false },
    { icon: Users, label: "Customers", active: false },
    { icon: BarChart3, label: "Analytics", active: false },
    { icon: Settings, label: "Settings", active: false },
  ];

  return (
    <div className="w-64 bg-[#09090b] border-r border-white/10 flex-col hidden lg:flex fixed h-full left-0 top-0 z-50">
      <div className="h-16 flex items-center px-6 border-b border-white/5 gap-3">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-blue-900/20">
          S
        </div>
        <span className="font-bold text-white text-lg tracking-tight">Store<span className="text-blue-500">Admin</span></span>
      </div>

      <nav className="p-4 space-y-1">
        {links.map((link, i) => (
          <button 
            key={i} 
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              link.active 
              ? "bg-blue-600/10 text-blue-500 border border-blue-600/20" 
              : "text-zinc-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <link.icon size={18} />
            <span className="flex-1 text-left">{link.label}</span>
            {link.badge && <span className="bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{link.badge}</span>}
          </button>
        ))}
      </nav>

      <div className="mt-auto p-4 border-t border-white/5">
        <div className="bg-zinc-900 rounded-xl p-4 border border-white/5">
           <h4 className="text-white text-sm font-bold mb-1">Pro Plan</h4>
           <p className="text-zinc-500 text-xs mb-3">Your store is growing fast!</p>
           <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden mb-2">
              <div className="w-[75%] h-full bg-blue-500 rounded-full"></div>
           </div>
           <p className="text-zinc-400 text-[10px]">75% of limits used</p>
        </div>
      </div>
    </div>
  );
};

// --- 2. STATS GRID ---
const StatsGrid = () => {
  const stats = [
    { title: "Total Revenue", value: "$45,231.89", trend: "+20.1%", positive: true, icon: CreditCard },
    { title: "Active Orders", value: "+573", trend: "+201", positive: true, icon: ShoppingBag },
    { title: "Total Products", value: "2,345", trend: "-1.5%", positive: false, icon: Package },
    { title: "Returns", value: "12", trend: "-4.5%", positive: true, icon: Truck }, // Less returns is positive
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="bg-[#09090b] border border-white/10 p-6 rounded-2xl hover:border-white/20 transition-all group"
        >
          <div className="flex justify-between items-start mb-4">
             <div className="p-2 bg-zinc-900 rounded-lg text-zinc-400 group-hover:text-white transition-colors">
                <stat.icon size={20} />
             </div>
             <span className={`text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 ${stat.positive ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"}`}>
                {stat.positive ? <ArrowUpRight size={12} /> : <ArrowUpRight size={12} className="rotate-90" />}
                {stat.trend}
             </span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
          <p className="text-zinc-500 text-sm">{stat.title}</p>
        </motion.div>
      ))}
    </div>
  );
};

// --- 3. REVENUE CHART AREA ---
const RevenueOverview = () => {
   return (
      <div className="bg-[#09090b] border border-white/10 rounded-2xl p-6 lg:col-span-2">
         <div className="flex justify-between items-center mb-8">
            <div>
               <h3 className="text-white font-bold text-lg">Revenue Overview</h3>
               <p className="text-zinc-500 text-sm">Compare to previous year</p>
            </div>
            <select className="bg-zinc-900 border border-white/10 text-zinc-300 text-sm rounded-lg px-3 py-1.5 outline-none">
               <option>This Year</option>
               <option>Last Year</option>
            </select>
         </div>
         
         <div className="h-64 flex items-end justify-between gap-2 relative">
            {/* Background Lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
               {[1,2,3,4].map(i => <div key={i} className="w-full h-px bg-white/5 border-t border-dashed border-zinc-800"></div>)}
            </div>

            {/* Bars */}
            {[65, 45, 75, 55, 85, 70, 90, 60, 75, 85, 95, 80].map((h, i) => (
               <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  transition={{ duration: 0.8, delay: i * 0.05 }}
                  className="w-full bg-blue-600/20 hover:bg-blue-600 rounded-t-sm relative group cursor-pointer transition-all"
               >
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-zinc-800 text-white text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 whitespace-nowrap border border-white/10">
                     ${h * 840}
                  </div>
               </motion.div>
            ))}
         </div>
         <div className="flex justify-between mt-4 text-xs text-zinc-500 font-medium uppercase tracking-wider">
            <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
         </div>
      </div>
   );
};

// --- 4. TOP PRODUCTS LIST ---
const TopProducts = () => {
   return (
      <div className="bg-[#09090b] border border-white/10 rounded-2xl p-6">
         <div className="flex justify-between items-center mb-6">
            <h3 className="text-white font-bold text-lg">Top Products</h3>
            <button className="text-blue-500 text-xs font-bold hover:underline">View All</button>
         </div>
         <div className="space-y-6">
            {topProducts.map((prod, i) => (
               <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-500 text-xs font-bold">
                     #{i+1}
                  </div>
                  <div className="flex-1">
                     <div className="flex justify-between mb-1">
                        <span className="text-white font-medium text-sm">{prod.name}</span>
                        <span className="text-zinc-400 text-sm">{prod.price}</span>
                     </div>
                     <div className="flex items-center gap-2 text-xs text-zinc-500">
                        <span>{prod.sales} sales</span>
                        <span className="w-1 h-1 bg-zinc-700 rounded-full"></span>
                        <span className={prod.stock < 20 ? "text-red-500" : "text-emerald-500"}>
                           {prod.stock} in stock
                        </span>
                     </div>
                     <div className="w-full h-1 bg-zinc-900 rounded-full mt-2 overflow-hidden">
                        <div className="h-full bg-blue-600 rounded-full" style={{ width: `${Math.random() * 60 + 20}%` }}></div>
                     </div>
                  </div>
               </div>
            ))}
         </div>
      </div>
   );
};

// --- 5. RECENT ORDERS TABLE ---
const OrdersTable = () => {
   return (
      <div className="bg-[#09090b] border border-white/10 rounded-2xl overflow-hidden">
         <div className="p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="text-white font-bold text-lg">Recent Orders</h3>
            <div className="flex gap-2">
               <button className="px-3 py-1.5 bg-zinc-900 border border-white/10 rounded-lg text-xs font-medium text-zinc-300 hover:text-white flex items-center gap-2">
                  <Filter size={14} /> Filter
               </button>
               <button className="px-3 py-1.5 bg-zinc-900 border border-white/10 rounded-lg text-xs font-medium text-zinc-300 hover:text-white flex items-center gap-2">
                  <Download size={14} /> Export
               </button>
            </div>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-zinc-400">
               <thead className="bg-zinc-900/50 text-xs uppercase font-medium border-b border-white/5">
                  <tr>
                     <th className="px-6 py-4">Order ID</th>
                     <th className="px-6 py-4">Product</th>
                     <th className="px-6 py-4">Customer</th>
                     <th className="px-6 py-4">Date</th>
                     <th className="px-6 py-4">Amount</th>
                     <th className="px-6 py-4">Status</th>
                     <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-white/5">
                  {orders.map((order, i) => (
                     <tr key={i} className="hover:bg-white/5 transition-colors group">
                        <td className="px-6 py-4 font-mono text-zinc-500 group-hover:text-blue-400 transition-colors cursor-pointer">{order.id}</td>
                        <td className="px-6 py-4 flex items-center gap-3">
                           <img src={order.img} className="w-8 h-8 rounded-md bg-zinc-800 object-cover" />
                           <span className="text-white font-medium">{order.product}</span>
                        </td>
                        <td className="px-6 py-4">{order.customer}</td>
                        <td className="px-6 py-4">{order.date}</td>
                        <td className="px-6 py-4 text-white font-medium">{order.amount}</td>
                        <td className="px-6 py-4">
                           <StatusBadge status={order.status} />
                        </td>
                        <td className="px-6 py-4 text-right">
                           <button className="p-1 hover:bg-white/10 rounded text-zinc-500 hover:text-white"><MoreHorizontal size={16} /></button>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
   );
};

const StatusBadge = ({ status }) => {
   const styles = {
      Paid: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
      Processing: "bg-blue-500/10 text-blue-500 border-blue-500/20",
      Shipped: "bg-purple-500/10 text-purple-500 border-purple-500/20",
      Refunded: "bg-zinc-500/10 text-zinc-500 border-zinc-500/20"
   };
   
   return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${styles[status] || styles.Refunded} flex items-center gap-1.5 w-fit`}>
         <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
         {status}
      </span>
   );
};

// --- MAIN PAGE ---
const DashboardFive = () => {
  return (
    <div className="min-h-screen bg-black text-zinc-200 font-sans selection:bg-blue-500/30">
      <Sidebar />
      
      <div className="lg:pl-64 flex flex-col min-h-screen">
         {/* Header */}
         <header className="h-16 border-b border-white/5 bg-[#09090b]/80 backdrop-blur sticky top-0 z-40 px-6 flex items-center justify-between">
            <h1 className="text-xl font-bold text-white">Overview</h1>
            <div className="flex items-center gap-4">
               <div className="relative hidden md:block">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input type="text" placeholder="Search orders..." className="bg-zinc-900 border border-white/10 rounded-lg pl-9 pr-4 py-1.5 text-sm text-white outline-none focus:border-blue-500 transition-colors w-64" />
               </div>
               <button className="p-2 text-zinc-400 hover:text-white relative">
                  <Bell size={20} />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
               </button>
               <button className="bg-white text-black px-4 py-1.5 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-zinc-200 transition-colors">
                  <Plus size={16} /> Add Product
               </button>
            </div>
         </header>

         <main className="p-6 space-y-6">
            <StatsGrid />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
               <RevenueOverview />
               <TopProducts />
            </div>
            <OrdersTable />
         </main>
      </div>
    </div>
  );
};

export default DashboardFive;