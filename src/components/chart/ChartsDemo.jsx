import React, { useState } from "react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, Radar, RadarChart, 
  PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend, ComposedChart, 
  ScatterChart, Scatter, RadialBarChart, RadialBar, Treemap, FunnelChart, Funnel, LabelList, ReferenceLine
} from "recharts";
import { 
  Activity, PieChart as PieIcon, BarChart3, Hexagon, 
  TrendingUp, CircleDollarSign, Target, Layers, Zap
} from "lucide-react";

// --- DATA MOCKS ---

// 1. General Series
const dataSeries = Array.from({ length: 12 }, (_, i) => ({
  name: `Week ${i + 1}`,
  uv: Math.floor(Math.random() * 4000) + 1000,
  pv: Math.floor(Math.random() * 3000) + 1000,
  amt: Math.floor(Math.random() * 2000) + 1000,
}));

// 2. Radial Data (Apple Watch Style)
const radialData = [
  { name: 'Move', uv: 31.47, fill: '#ef4444' },
  { name: 'Exercise', uv: 26.69, fill: '#22c55e' },
  { name: 'Stand', uv: 15.69, fill: '#3b82f6' },
];

// 3. Treemap Data (File Sizes/Stocks)
const treeData = [
  { name: 'Tech', size: 1200, fill: '#3b82f6' },
  { name: 'Finance', size: 800, fill: '#6366f1' },
  { name: 'Energy', size: 600, fill: '#a855f7' },
  { name: 'Health', size: 400, fill: '#ec4899' },
  { name: 'Retail', size: 300, fill: '#f43f5e' },
];

// 4. Funnel Data
const funnelData = [
  { value: 100, name: 'Impressions', fill: '#3b82f6' },
  { value: 80, name: 'Clicks', fill: '#6366f1' },
  { value: 50, name: 'Signups', fill: '#8b5cf6' },
  { value: 40, name: 'Purchases', fill: '#d946ef' },
  { value: 26, name: 'Retained', fill: '#ec4899' },
];

// 5. Scatter Data
const scatterData = Array.from({ length: 20 }, () => ({
  x: Math.floor(Math.random() * 500),
  y: Math.floor(Math.random() * 500),
  z: Math.floor(Math.random() * 500),
}));

// --- HELPERS ---

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-black/80 backdrop-blur-md border border-white/10 p-3 rounded-lg shadow-2xl">
        <p className="text-zinc-400 text-xs mb-2 font-mono uppercase tracking-widest">{label}</p>
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center gap-2 text-sm font-bold text-white">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color || entry.payload.fill }} />
            <span className="capitalize">{entry.name}:</span>
            <span className="font-mono">{entry.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const Section = ({ title, icon: Icon, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 bg-[#0a0a0a] overflow-hidden ${className}`}>
    <h3 className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-12 border-b border-white/5 pb-4 flex items-center gap-2">
      <Icon size={14} /> {title}
    </h3>
    <div className="w-full h-full">
      {children}
    </div>
  </div>
);

// --- MAIN COMPONENT ---
const ChartsDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-20">
           <span className="text-blue-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
             Pro <span className="text-zinc-600">Charts.</span>
           </h1>
           <p className="text-zinc-400 text-lg max-w-2xl">
             15+ High-fidelity visualizations powered by Recharts. 
             Optimized for Dark Mode data-heavy applications.
           </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* 1. COMPOSED CHART (Bar + Line + Area) */}
          <Section title="Mixed Analytics (Revenue vs Growth)" icon={Activity} className="lg:col-span-2">
             <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <ComposedChart data={dataSeries}>
                      <defs>
                         <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                         </linearGradient>
                      </defs>
                      <XAxis dataKey="name" stroke="#52525b" tick={{fill:'#71717a', fontSize: 10}} tickLine={false} axisLine={false} />
                      <YAxis stroke="#52525b" tick={{fill:'#71717a', fontSize: 10}} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                      <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
                      <CartesianGrid stroke="#27272a" strokeDasharray="3 3" vertical={false} />
                      <Area type="monotone" dataKey="amt" fill="url(#colorUv)" stroke="#3b82f6" />
                      <Bar dataKey="pv" barSize={20} fill="#27272a" radius={[4, 4, 0, 0]} />
                      <Line type="monotone" dataKey="uv" stroke="#ec4899" strokeWidth={3} dot={{r:4, fill:'#050505', strokeWidth:2}} />
                   </ComposedChart>
                </ResponsiveContainer>
             </div>
          </Section>

          {/* 2. STACKED BAR CHART */}
          <Section title="Stacked Demographics" icon={BarChart3}>
             <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={dataSeries} stackOffset="sign">
                      <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                      <XAxis dataKey="name" stroke="#52525b" tick={{fill:'#71717a', fontSize: 10}} tickLine={false} axisLine={false} />
                      <Tooltip content={<CustomTooltip />} cursor={{fill: 'transparent'}} />
                      <Bar dataKey="pv" stackId="stack" fill="#10b981" radius={[0,0,4,4]} />
                      <Bar dataKey="uv" stackId="stack" fill="#3b82f6" radius={[4,4,0,0]} />
                   </BarChart>
                </ResponsiveContainer>
             </div>
          </Section>

          {/* 3. TINY SPARKLINES (Dashboard Cards) */}
          <Section title="Micro Sparklines" icon={Zap}>
             <div className="grid grid-cols-2 gap-6 h-[300px]">
                
                {/* Sparkline 1 */}
                <div className="bg-zinc-900/50 rounded-xl p-4 flex flex-col justify-between border border-white/5">
                   <div>
                      <span className="text-zinc-500 text-xs uppercase">Users</span>
                      <h4 className="text-2xl font-bold text-white">12.5k</h4>
                   </div>
                   <div className="h-16">
                      <ResponsiveContainer width="100%" height="100%">
                         <LineChart data={dataSeries}>
                            <Line type="monotone" dataKey="uv" stroke="#ec4899" strokeWidth={2} dot={false} />
                         </LineChart>
                      </ResponsiveContainer>
                   </div>
                </div>

                {/* Sparkline 2 */}
                <div className="bg-zinc-900/50 rounded-xl p-4 flex flex-col justify-between border border-white/5">
                   <div>
                      <span className="text-zinc-500 text-xs uppercase">Bounce</span>
                      <h4 className="text-2xl font-bold text-white">42%</h4>
                   </div>
                   <div className="h-16">
                      <ResponsiveContainer width="100%" height="100%">
                         <BarChart data={dataSeries}>
                            <Bar dataKey="pv" fill="#3b82f6" radius={[2,2,0,0]} />
                         </BarChart>
                      </ResponsiveContainer>
                   </div>
                </div>

             </div>
          </Section>

          {/* 4. RADIAL BAR (Apple Watch Rings) */}
          <Section title="Activity Rings" icon={Target}>
             <div className="h-[300px] w-full flex items-center justify-center relative">
                <ResponsiveContainer width="100%" height="100%">
                   <RadialBarChart innerRadius="30%" outerRadius="100%" data={radialData} startAngle={180} endAngle={0}>
                      <RadialBar minAngle={15} label={{ position: 'insideStart', fill: '#fff' }} background clockWise={true} dataKey="uv" cornerRadius={10} />
                      <Legend iconSize={10} layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{fontSize: '12px', color: '#a1a1aa'}} />
                      <Tooltip content={<CustomTooltip />} />
                   </RadialBarChart>
                </ResponsiveContainer>
             </div>
          </Section>

          {/* 5. TREEMAP (Categories) */}
          <Section title="Market Segmentation" icon={Layers}>
             <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <Treemap
                      data={treeData}
                      dataKey="size"
                      stroke="#fff"
                      fill="#8884d8"
                      content={({ root, depth, x, y, width, height, index, payload, colors, rank, name }) => (
                        <g>
                           <rect
                              x={x} y={y} width={width} height={height}
                              style={{ fill: payload?.fill, stroke: '#050505', strokeWidth: 2, rx: 8 }}
                           />
                           {width > 50 && height > 30 && (
                              <text x={x + width / 2} y={y + height / 2 + 7} textAnchor="middle" fill="#fff" fontSize={12} fontWeight="bold">
                                 {name}
                              </text>
                           )}
                        </g>
                      )}
                   />
                </ResponsiveContainer>
             </div>
          </Section>

          {/* 6. RADAR CHART (Detailed) */}
          <Section title="Skill Analysis" icon={Hexagon}>
             <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <RadarChart cx="50%" cy="50%" outerRadius="80%" data={dataSeries.slice(0,6)}>
                      <PolarGrid stroke="#27272a" />
                      <PolarAngleAxis dataKey="name" tick={{ fill: '#71717a', fontSize: 10 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 5000]} tick={false} axisLine={false} />
                      <Radar name="Budget" dataKey="uv" stroke="#ec4899" strokeWidth={2} fill="#ec4899" fillOpacity={0.2} />
                      <Radar name="Spend" dataKey="pv" stroke="#3b82f6" strokeWidth={2} fill="#3b82f6" fillOpacity={0.2} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend />
                   </RadarChart>
                </ResponsiveContainer>
             </div>
          </Section>

          {/* 7. FUNNEL CHART (Conversion) */}
          <Section title="Conversion Funnel" icon={TrendingUp}>
             <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <FunnelChart>
                      <Tooltip content={<CustomTooltip />} />
                      <Funnel
                         data={funnelData}
                         dataKey="value"
                         isAnimationActive
                      >
                         <LabelList position="right" fill="#fff" stroke="none" dataKey="name" />
                      </Funnel>
                   </FunnelChart>
                </ResponsiveContainer>
             </div>
          </Section>

          {/* 8. SCATTER PLOT (Distribution) */}
          <Section title="User Distribution" icon={CircleDollarSign}>
             <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                      <XAxis type="number" dataKey="x" name="Time" stroke="#52525b" tick={{fill:'#71717a', fontSize: 10}} tickLine={false} axisLine={false} />
                      <YAxis type="number" dataKey="y" name="Value" stroke="#52525b" tick={{fill:'#71717a', fontSize: 10}} tickLine={false} axisLine={false} />
                      <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
                      <Scatter name="A" data={scatterData} fill="#8884d8">
                         {scatterData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={['#3b82f6', '#ec4899', '#10b981'][index % 3]} />
                         ))}
                      </Scatter>
                   </ScatterChart>
                </ResponsiveContainer>
             </div>
          </Section>

          {/* 9. REFERENCE LINE CHART (Thresholds) */}
          <Section title="Threshold Monitoring" icon={Activity} className="lg:col-span-2">
             <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <LineChart data={dataSeries}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                      <XAxis dataKey="name" stroke="#52525b" tick={{fill:'#71717a', fontSize: 10}} tickLine={false} axisLine={false} />
                      <YAxis stroke="#52525b" tick={{fill:'#71717a', fontSize: 10}} tickLine={false} axisLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      
                      {/* Threshold Line */}
                      <ReferenceLine y={3000} label="Target" stroke="red" strokeDasharray="3 3" />
                      
                      <Line type="step" dataKey="uv" stroke="#10b981" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="pv" stroke="#6366f1" strokeWidth={2} dot={{fill: '#6366f1'}} />
                   </LineChart>
                </ResponsiveContainer>
             </div>
          </Section>

        </div>
      </div>
    </div>
  );
};

export default ChartsDemo;