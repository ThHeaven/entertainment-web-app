import React, { createContext, useState, useEffect } from 'react';

// 1. Create the Context (The empty storage container)
export const AppContext = createContext();

export function AppProvider({ children }) {
    // Global State 1: Active Nav Tab ('home', 'movies', 'tv', 'bookmarks')
    const [activeTab, setActiveTab] = useState('home');

    // Global State 2: Search Query String
    const [searchQuery, setSearchQuery] = useState('');

    // Global State 3: Array of bookmarked media IDs (saved to localStorage!)
    const [bookmarks, setBookmarks] = useState(() => {
        const saved = localStorage.getItem('entertainment_bookmarks');
        return saved ? JSON.parse(saved) : [];
    });

    // Keep localStorage synced
    useEffect(() => {
        localStorage.setItem('entertainment_bookmarks', JSON.stringify(bookmarks));
    }, [bookmarks]);

    // Global Action: Toggle bookmark status
    const toggleBookmark = (id) => {
        setBookmarks((prev) =>
            prev.includes(id) ? prev.filter((bId) => bId !== id) : [...prev, id]
        );
    };

    // 2. Share the state variables and actions with the whole application
    return (
        <AppContext.Provider value={{
            activeTab,
            setActiveTab,
            searchQuery,
            setSearchQuery,
            bookmarks,
            toggleBookmark
        }}>
            {children}
        </AppContext.Provider>
    );
}