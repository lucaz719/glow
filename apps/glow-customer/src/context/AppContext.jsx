import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};

export const AppProvider = ({ children }) => {
    // Wallet State
    const [walletBalance, setWalletBalance] = useState(2450);
    const [transactions, setTransactions] = useState([
        { id: 1, icon: "sunny", title: "Daily Routine", sub: "Completed at 8:30 AM", amount: "+5", date: new Date().toISOString() },
        { id: 2, icon: "verified_user", title: "Product Verified", sub: "Authenticity Check", amount: "+10", date: new Date().toISOString() },
        { id: 3, icon: "star", title: "Salon Review", sub: "Glow Spa - Downtown", amount: "+15", date: new Date().toISOString() },
        { id: 4, icon: "face", title: "Skin Scan", sub: "Monthly Assessment", amount: "+50", date: new Date().toISOString() },
    ]);

    // Community / Sustainability State
    const [communityProgress, setCommunityProgress] = useState({
        totalRecycled: 842,
        targetRecycled: 1000,
        bottlesThisMonth: 124
    });

    // Kitchen/Pantry AI State
    const [kitchenIngredients, setKitchenIngredients] = useState([]);
    const [savedRecipes, setSavedRecipes] = useState([]);

    const addCredits = (amount, title, icon = "payments") => {
        setWalletBalance(prev => prev + amount);
        const newTransaction = {
            id: Date.now(),
            icon,
            title,
            sub: "Credit Earned",
            amount: `+${amount}`,
            date: new Date().toISOString()
        };
        setTransactions(prev => [newTransaction, ...prev]);

        // Update community progress if it's a recycling reward
        if (title.toLowerCase().includes('recycle')) {
            setCommunityProgress(prev => ({
                ...prev,
                totalRecycled: prev.totalRecycled + 1,
                bottlesThisMonth: prev.bottlesThisMonth + 1
            }));
        }
    };

    const value = {
        walletBalance,
        transactions,
        communityProgress,
        kitchenIngredients,
        setKitchenIngredients,
        savedRecipes,
        setSavedRecipes,
        addCredits
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};
