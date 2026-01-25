import React from 'react';
import { UserCheck, UserX, MoreHorizontal } from 'lucide-react';

export default function Vendors() {
    const vendors = [
        { id: 'V-8821', name: 'Sephora (Oxford St)', status: 'Verified', trustScore: 98 },
        { id: 'V-8822', name: 'Boots (Piccadilly)', status: 'Verified', trustScore: 95 },
        { id: 'V-9012', name: 'Unknown Setup #1', status: 'Flagged', trustScore: 12 },
    ];

    return (
        <div className="p-8 bg-black min-h-screen text-white pl-64">
            <h1 className="text-3xl font-bold mb-8">Vendor Management</h1>
            <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-800/50 text-gray-400">
                        <tr>
                            <th className="p-4">Vendor</th>
                            <th className="p-4">ID</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Trust Score</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                        {vendors.map(v => (
                            <tr key={v.id} className="hover:bg-gray-800/50">
                                <td className="p-4 font-medium">{v.name}</td>
                                <td className="p-4 font-mono text-gray-400 text-sm">{v.id}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${v.status === 'Verified' ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'}`}>
                                        {v.status}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-24 bg-gray-800 h-2 rounded-full overflow-hidden">
                                            <div className={`h-full rounded-full ${v.trustScore > 80 ? 'bg-green-500' : 'bg-red-500'}`} style={{ width: `${v.trustScore}%` }}></div>
                                        </div>
                                        <span className="text-sm text-gray-400">{v.trustScore}%</span>
                                    </div>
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
