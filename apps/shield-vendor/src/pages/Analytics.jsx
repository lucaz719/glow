import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { ArrowUpRight, TrendingUp, DollarSign, Activity } from 'lucide-react';

const consumptionData = [
    { name: 'Jan', consumption: 400, revenue: 2400 },
    { name: 'Feb', consumption: 300, revenue: 1398 },
    { name: 'Mar', consumption: 550, revenue: 9800 },
    { name: 'Apr', consumption: 480, revenue: 3908 },
    { name: 'May', consumption: 600, revenue: 4800 },
    { name: 'Jun', consumption: 750, revenue: 6800 },
];

const categoryData = [
    { name: 'Serums', value: 45 },
    { name: 'Creams', value: 30 },
    { name: 'Cleansers', value: 25 },
];

const KPI = ({ title, value, sub, icon: Icon, trend }) => (
    <div className="bg-gray-900/40 backdrop-blur-xl border border-white/5 p-6 rounded-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-50 text-gray-700 group-hover:text-cyan-500/20 transition-colors">
            <Icon size={48} strokeWidth={1} />
        </div>
        <div className="relative z-10">
            <p className="text-gray-400 text-sm font-medium mb-1">{title}</p>
            <h3 className="text-3xl font-bold text-white mb-2">{value}</h3>
            <div className="flex items-center gap-2 text-xs">
                <span className={`flex items-center gap-0.5 ${trend > 0 ? 'text-green-400' : 'text-red-400'}`}>
                    <ArrowUpRight size={12} /> {Math.abs(trend)}%
                </span>
                <span className="text-gray-600">vs last month</span>
            </div>
        </div>
        <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 w-full opacity-50" />
    </div>
);

export default function Analytics() {
    return (
        <div className="min-h-screen bg-[#050507] text-white pl-80 pr-8 py-8 font-sans">
            <div className="flex justify-between items-center mb-10">
                <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
                    Performance
                </h1>
                <div className="flex gap-2">
                    <select className="bg-gray-900 border border-white/10 rounded-lg px-4 py-2 text-sm text-gray-300 focus:outline-none focus:border-cyan-500">
                        <option>Last 6 Months</option>
                        <option>Year to Date</option>
                    </select>
                </div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-4 gap-6 mb-8">
                <KPI title="Total Revenue" value="$42,890" sub="+$4.2k" icon={DollarSign} trend={12.5} />
                <KPI title="Active Usage" value="2,405 L" sub="+120 L" icon={Activity} trend={5.2} />
                <KPI title="Refills Processed" value="892" sub="+34" icon={TrendingUp} trend={8.1} />
                <KPI title="Customer Retention" value="94%" sub="-1%" icon={Activity} trend={-0.5} />
            </div>

            {/* Main Graphs */}
            <div className="grid grid-cols-3 gap-6">

                {/* Revenue & Consumption Area Chart */}
                <div className="col-span-2 bg-gray-900/40 backdrop-blur-xl border border-white/5 p-6 rounded-3xl h-[400px]">
                    <h3 className="text-lg font-bold mb-6 text-gray-200">Revenue vs Consumption</h3>
                    <ResponsiveContainer width="100%" height="85%">
                        <AreaChart data={consumptionData}>
                            <defs>
                                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorCons" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff0a" vertical={false} />
                            <XAxis dataKey="name" stroke="#6b7280" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <YAxis stroke="#6b7280" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', color: '#fff', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5)' }}
                                itemStyle={{ color: '#fff' }}
                            />
                            <Legend wrapperStyle={{ paddingTop: '20px' }} />
                            <Area type="monotone" dataKey="revenue" name="Revenue ($)" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                            <Area type="monotone" dataKey="consumption" name="Volume (L)" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorCons)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Category Mix Bar Chart */}
                <div className="bg-gray-900/40 backdrop-blur-xl border border-white/5 p-6 rounded-3xl h-[400px]">
                    <h3 className="text-lg font-bold mb-6 text-gray-200">Product Categories</h3>
                    <ResponsiveContainer width="100%" height="85%">
                        <BarChart data={categoryData} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff0a" horizontal={false} />
                            <XAxis type="number" stroke="#6b7280" hide />
                            <YAxis dataKey="name" type="category" stroke="#6b7280" width={80} tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <Tooltip
                                cursor={{ fill: '#ffffff0a' }}
                                contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', color: '#fff', borderRadius: '12px' }}
                            />
                            <Bar dataKey="value" fill="#06b6d4" radius={[0, 4, 4, 0]} barSize={32} name="Sales Share %">
                                {
                                    categoryData.map((entry, index) => (
                                        <cell key={`cell-${index}`} fill={index === 0 ? '#06b6d4' : index === 1 ? '#3b82f6' : '#6366f1'} />
                                    ))
                                }
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>

            </div>
        </div>
    )
}
