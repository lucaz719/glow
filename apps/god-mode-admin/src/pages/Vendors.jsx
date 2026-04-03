import React, { useState, useEffect } from 'react';
import { UserCheck, UserX, MoreHorizontal, Store } from 'lucide-react';
import { MockDB } from '../services/MockDB';

export default function Vendors() {
    const [vendors, setVendors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadVendors = async () => {
            const data = await MockDB.getVendors();
            setVendors(data);
            setLoading(false);
        };
        loadVendors();
    }, []);

    return (
        <div className="p-8 bg-black min-h-screen text-white pl-64">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Vendor Management</h1>
                    <p className="text-gray-500 text-sm mt-1">Found {vendors.length} active business nodes</p>
                </div>
                <div className="bg-primary/20 text-primary px-4 py-2 rounded-lg border border-primary/20 text-xs font-bold uppercase tracking-widest">
                    Authorized Ledger
                </div>
            </div>

            <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-800/50 text-gray-400 text-xs font-bold uppercase tracking-widest">
                        <tr>
                            <th className="p-4">Vendor</th>
                            <th className="p-4">ID</th>
                            <th className="p-4">Type</th>
                            <th className="p-4">Status</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                        {loading ? (
                            <tr>
                                <td colSpan="5" className="p-20 text-center text-gray-500 font-mono">LOADING NODES...</td>
                            </tr>
                        ) : vendors.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="p-20 text-center text-gray-500 font-mono italic">NO VENDORS REGISTERED</td>
                            </tr>
                        ) : vendors.map(v => (
                            <tr key={v.id} className="hover:bg-gray-800/50 transition-colors">
                                <td className="p-4 font-medium flex items-center gap-3">
                                    <div className="size-8 bg-zinc-800 rounded flex items-center justify-center text-zinc-400">
                                        <Store size={16} />
                                    </div>
                                    <div>
                                        <p>{v.name}</p>
                                        <p className="text-[10px] text-gray-500">{v.email}</p>
                                    </div>
                                </td>
                                <td className="p-4 font-mono text-gray-400 text-xs">{v.id}</td>
                                <td className="p-4 text-xs font-bold text-gray-400 uppercase tracking-widest">{v.type || 'Salon'}</td>
                                <td className="p-4">
                                    <span className="px-2 py-1 rounded-[4px] text-[10px] font-black uppercase tracking-tighter bg-emerald-950 text-emerald-400 border border-emerald-500/20">
                                        Verified
                                    </span>
                                </td>
                                <td className="p-4 text-right">
                                    <button className="p-2 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-white transition-colors">
                                        <MoreHorizontal size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
