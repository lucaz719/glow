import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, Cell } from 'recharts';
import { ArrowUpRight, TrendingUp, DollarSign, Activity, Package, Scan } from 'lucide-react';
import { MockDB } from '../services/MockDB';

export default function Analytics() {
    const [stats, setStats] = useState({ revenue: 0, scans: 0, mints: 0 });
    const [productPerformance, setProductPerformance] = useState([]);

    useEffect(() => {
        const loadData = async () => {
            const products = await MockDB.getProducts();

            // Calculate KPIs
            const totalMints = products.length;
            const totalScans = products.reduce((acc, p) => acc + (p.scannedBy?.length || 0), 0);
            const estRevenue = totalMints * 45; // Mock avg price $45

            setStats({
                revenue: estRevenue,
                scans: totalScans,
                mints: totalMints
            });

            // Prepare Chart Data
            const chartData = products.slice(0, 5).map(p => ({
                name: p.name.split(' ').slice(0, 2).join(' '), // Shorten name
                value: p.scannedBy?.length || 0
            }));
            setProductPerformance(chartData);
        };
        loadData();
    }, []);

    return (
        <div className="p-4 md:p-8 bg-[#050507] text-white font-sans">
            <div className="flex justify-between items-center mb-10">
                <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
                    Performance
                </h1>
                <div className="bg-gray-900 px-4 py-2 rounded-lg border border-white/10 text-xs text-gray-400">
                    Live Data Mode
                </div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-4 gap-6 mb-8">
                <KPI title="Est. Revenue" value={`$${stats.revenue.toLocaleString()}`} sub="Based on Mints" icon={DollarSign} trend={12.5} />
                <KPI title="Total Scans" value={stats.scans} sub="Consumer Engagement" icon={Scan} trend={5.2} />
                <KPI title="Products Minted" value={stats.mints} sub="Inventory" icon={Package} trend={8.1} />
                <KPI title="Scan Rate" value={`${stats.mints > 0 ? ((stats.scans / stats.mints) * 100).toFixed(1) : 0}%`} sub="Avg Scans/Product" icon={Activity} trend={-0.5} />
            </div>

            {/* Main Graphs */}
            <div className="grid grid-cols-3 gap-6">

                {/* Scans per Product Chart */}
                <div className="col-span-3 bg-gray-900/40 backdrop-blur-xl border border-white/5 p-6 rounded-3xl h-[400px]">
                    <h3 className="text-lg font-bold mb-6 text-gray-200">Top Products by Scans</h3>
                    <ResponsiveContainer width="100%" height="85%">
                        <BarChart data={productPerformance.length > 0 ? productPerformance : [{ name: 'No Data', value: 0 }]}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff0a" vertical={false} />
                            <XAxis dataKey="name" stroke="#6b7280" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <YAxis stroke="#6b7280" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <Tooltip
                                cursor={{ fill: '#ffffff0a' }}
                                contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', color: '#fff', borderRadius: '12px' }}
                            />
                            <Bar dataKey="value" fill="#06b6d4" radius={[4, 4, 0, 0]} barSize={60} name="Scans">
                                {
                                    productPerformance.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={['#06b6d4', '#3b82f6', '#6366f1'][index % 3]} />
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
