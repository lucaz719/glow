export default function Refills() {
    return (
        <div className="p-8 bg-black min-h-screen text-white pl-64">
            <h1 className="text-3xl font-bold mb-8">Refill Management</h1>
            <div className="grid grid-cols-3 gap-6">
                {/* Card for refill station status */}
                <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
                    <h3 className="text-xl font-bold mb-2">Station A (London)</h3>
                    <p className="text-gray-400 mb-4">Tank Level: 45%</p>
                    <div className="w-full bg-gray-800 h-4 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 w-[45%]"></div>
                    </div>
                </div>
            </div>
        </div>
    )
}
