import React from 'react';
import { Link } from 'react-router-dom';

export default function Marketplace() {
    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-gray-900 dark:text-gray-100 pb-20">
            <div className="max-w-md mx-auto min-h-screen flex flex-col relative overflow-x-hidden">

                {/* TopAppBar */}
                <header className="sticky top-0 z-20 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Link to="/" className="flex size-8 shrink-0 items-center justify-center rounded-full hover:bg-rose-soft transition-colors cursor-pointer md:hidden">
                                <span className="material-symbols-outlined text-primary text-sm">arrow_back_ios_new</span>
                            </Link>
                            <span className="material-symbols-outlined text-primary hidden md:block">spa</span>
                            <h1 className="text-2xl font-display font-bold text-plum dark:text-pink-200">Marketplace</h1>
                        </div>
                        <div className="bg-white dark:bg-gray-800 shadow-sm border border-[#F2D8B3]/30 px-3 py-1.5 rounded-full flex items-center gap-1.5">
                            <span className="text-primary text-sm">✨</span>
                            <p className="text-primary text-sm font-bold tracking-tight">2,450 Credits</p>
                        </div>
                    </div>
                </header>

                {/* Category Tabs */}
                <nav className="px-4 mt-2">
                    <div className="flex border-b border-gray-200 dark:border-gray-700 overflow-x-auto no-scrollbar gap-6">
                        <button className="flex flex-col items-center justify-center border-b-[3px] border-primary pb-3 pt-2 shrink-0">
                            <p className="text-primary text-sm font-bold font-display">Products</p>
                        </button>
                        <button className="flex flex-col items-center justify-center border-b-[3px] border-transparent text-gray-500 dark:text-gray-400 pb-3 pt-2 shrink-0 hover:text-primary transition-colors">
                            <p className="text-sm font-medium font-display">Salon Discounts</p>
                        </button>
                        <button className="flex flex-col items-center justify-center border-b-[3px] border-transparent text-gray-500 dark:text-gray-400 pb-3 pt-2 shrink-0 hover:text-primary transition-colors">
                            <p className="text-sm font-medium font-display">Eco Rewards</p>
                        </button>
                    </div>
                </nav>

                {/* Main Content */}
                <main className="flex-1 p-4">
                    {/* Grid View of Items */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Item 1: Salon Discount */}
                        <div className="flex flex-col bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 group cursor-pointer hover:shadow-md transition-shadow">
                            <div className="relative aspect-square w-full">
                                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAETZbmzHuQFBVRx3B0XHiPm766czbTRDAPznIBb6os5LV0EcwnrZqJqR89NkMvBz7dPqn-Jj32szT8WM5U4dCwu6BNzvtmPurqBfVt_u34myFDjUanQ4XjFNaVnkph78d5R1drNap2B-hJw-DfeifaYDrby2yepsh_jWEzK1HpI2STj2oVk86LWB6Beey39TcKeVtFXFHp7sSMV2d5DmzSZBwK7k8psiMvds-IQpn5lSgdkKKavKlNDvchC7UT8QHdUHcQiguVdfuE")' }}></div>
                                <div className="absolute top-2 right-2 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-widest">Hot</div>
                            </div>
                            <div className="p-3 flex flex-col gap-1">
                                <h3 className="font-display font-bold text-plum dark:text-pink-100 text-sm leading-tight line-clamp-1">15% Off Radiant Spa</h3>
                                <div className="flex items-center gap-1 mt-1">
                                    <span className="text-primary font-bold text-sm">500</span>
                                    <span className="text-primary text-[10px] font-semibold uppercase">Credits</span>
                                </div>
                                <p className="text-gray-400 dark:text-gray-500 text-xs line-through">Original: $85</p>
                            </div>
                        </div>

                        {/* Item 2: Product */}
                        <div className="flex flex-col bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 group cursor-pointer hover:shadow-md transition-shadow">
                            <div className="relative aspect-square w-full">
                                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCcym1SQzjNAY_9Ja4rnnmpEDApb30XyIfc9qB3sMe0df-R1YO87XyPHr9v0Aw3FrKlPLpIycd0BVptI9eM_jnUDR3UzH6etJ7cMz--QeudBthyqOsVFU_vOd_v3trnodgbTSYXoi8uFiQjDWW7k2n6qhbGDXFSEQXCLGtXnF20lKo1Es3LBGFmkFLEqmwlf_q4eDjOEvuhElGfeuniQ3aCP8G8SRK8t1R9q1fABN1B-aH5OF7zrVKm5R-SiykfJlr5ikc3iQTsNUbK")' }}></div>
                            </div>
                            <div className="p-3 flex flex-col gap-1">
                                <h3 className="font-display font-bold text-plum dark:text-pink-100 text-sm leading-tight line-clamp-1">Hydration Serum</h3>
                                <div className="flex items-center gap-1 mt-1">
                                    <span className="text-primary font-bold text-sm">1200</span>
                                    <span className="text-primary text-[10px] font-semibold uppercase">Credits</span>
                                </div>
                                <p className="text-gray-400 dark:text-gray-500 text-xs line-through">Original: $45</p>
                            </div>
                        </div>

                        {/* Item 3: Eco Reward */}
                        <div className="flex flex-col bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 group cursor-pointer hover:shadow-md transition-shadow">
                            <div className="relative aspect-square w-full">
                                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBv_lbkYepDPFtl6vPPaf9x8N64c_hX-02BxVGYA0e__cNZ0o6tMJE9jqx_3IJ335PUobwQ7bF9MMPDzh9ZELDNWrHfM1GRWoc0Bjo7UE6j6aJtj6helUthr5nm_q3UjKfsRzJ2KTLkgd0G1dZXlL56aqAJiSObnhgu2Bw5A0z6w4SR88vrd7swPLN4QZxNgbBMdtzXFtlL_Uk7yLp_vq5RU-F6bE15NM5bdMJNs79yk1aY9TcIjPsXxRXBWslNc_XhrIwUFhjbh-XB")' }}></div>
                                <div className="absolute top-2 left-2 bg-[#4a6741] text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                                    <span className="material-symbols-outlined text-[12px]">eco</span> ECO
                                </div>
                            </div>
                            <div className="p-3 flex flex-col gap-1">
                                <h3 className="font-display font-bold text-plum dark:text-pink-100 text-sm leading-tight line-clamp-1">Eco-Refill Kit</h3>
                                <div className="flex items-center gap-1 mt-1">
                                    <span className="text-primary font-bold text-sm">800</span>
                                    <span className="text-primary text-[10px] font-semibold uppercase">Credits</span>
                                </div>
                                <p className="text-gray-400 dark:text-gray-500 text-xs line-through">Original: $30</p>
                            </div>
                        </div>

                        {/* Item 4: Product */}
                        <div className="flex flex-col bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 group cursor-pointer hover:shadow-md transition-shadow">
                            <div className="relative aspect-square w-full">
                                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA8234Xth3RkFHsONwYyisRkRsJl4Dfg-6dmCAhXa3gTubMByGFTkeXFUWXjcdWn2_MiXu8-4b4Q9xicGJ_vSG8Vc4s0YXbP9OGHwPY72fzAQ9FI-Plro_7vzSSX_u3DEUg1kT3I0zL89TDGXnPKSVxJ4dfI6obTK269bTcan7rY_bLBO-OLlh0MKjO-C1_XF1Tq7pKwOM3dZosOV-qWxb7tvNoVRtiHKmPW0AStN8gTBAL3ZvdGpjN0DkJG-3NxCdTWk_-YvRZiSxx")' }}></div>
                            </div>
                            <div className="p-3 flex flex-col gap-1">
                                <h3 className="font-display font-bold text-plum dark:text-pink-100 text-sm leading-tight line-clamp-1">Vitamin C Glow Mask</h3>
                                <div className="flex items-center gap-1 mt-1">
                                    <span className="text-primary font-bold text-sm">1000</span>
                                    <span className="text-primary text-[10px] font-semibold uppercase">Credits</span>
                                </div>
                                <p className="text-gray-400 dark:text-gray-500 text-xs line-through">Original: $38</p>
                            </div>
                        </div>
                    </div>

                    {/* Promotion Section */}
                    <div className="mt-8 bg-primary/10 dark:bg-primary/20 rounded-xl p-6 relative overflow-hidden text-center md:text-left">
                        <div className="relative z-10">
                            <h4 className="font-display text-lg font-bold text-plum dark:text-pink-200">Glow More, Spend Less</h4>
                            <p className="text-sm text-plum/70 dark:text-pink-200/70 mt-1 max-w-[200px] mx-auto md:mx-0">Unlock exclusive member-only skin rituals with your points.</p>
                            <Link to="/earn" className="mt-4 inline-block bg-primary text-white font-bold py-2 px-6 rounded-full text-xs transition-transform active:scale-95 shadow-lg shadow-primary/20">
                                Earn More Credits
                            </Link>
                        </div>
                        <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-primary/20 text-9xl">auto_awesome</span>
                    </div>
                </main>

                {/* Bottom Navigation Bar */}
                <div className="sticky bottom-0 w-full bg-white/90 dark:bg-[#2a1e2a]/90 backdrop-blur-md border-t border-rose-soft/30 px-6 py-3 flex justify-between items-center z-50">
                    <Link to="/" className="flex flex-col items-center gap-1 text-[#8e576d] dark:text-rose-soft/50 opacity-60 hover:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined">home</span>
                        <span className="text-[10px] font-bold">Home</span>
                    </Link>
                    <Link to="/wallet" className="flex flex-col items-center gap-1 text-[#8e576d] dark:text-rose-soft/50 opacity-60 hover:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined">account_balance_wallet</span>
                        <span className="text-[10px] font-bold">Wallet</span>
                    </Link>
                    <div className="flex flex-col items-center gap-1 text-primary scale-110">
                        <span className="material-symbols-outlined fill-1">local_mall</span>
                        <span className="text-[10px] font-bold">Shop</span>
                    </div>
                    <Link to="/profile" className="flex flex-col items-center gap-1 text-[#8e576d] dark:text-rose-soft/50 opacity-60 hover:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined">person</span>
                        <span className="text-[10px] font-bold">Profile</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
