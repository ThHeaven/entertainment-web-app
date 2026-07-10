import React, { createContext, useState, useEffect } from 'react';
import { ENV } from "./config/env.js";

export const AppContext = createContext();

// Converts raw complex TMDB API responses into a clean, uniform frontend data
const normalizeTMDBItem = (item, imageType = 'poster') => {
    const imagePath = imageType === 'backdrop' ? item.backdrop_path : item.poster_path;
    const imageWidth = imageType === 'backdrop' ? 'w780' : 'w500';

    return {
        id: item.id.toString(),
        title: item.title || item.name,
        year: (item.release_date || item.first_air_date || '').split('-')[0],
        category: item.media_type === 'tv' || item.first_air_date ? 'TV Series' : 'Movie',
        rating: item.adult ? 'R' : 'PG-13',
        thumbnail: imagePath
            ? `https://image.tmdb.org/t/p/${imageWidth}${imagePath}`
            : 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=500'
    };
};

export function AppProvider({ children }) {
    const [activeTab, setActiveTab] = useState('home');
    const [searchQuery, setSearchQuery] = useState('');
    const [movies, setMovies] = useState([]);
    const [trendingMovies, setTrendingMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    // Pagination state metrics for infinite scroll synchronization
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    // Track ID arrays strictly for instant UI active/inactive flag states
    const [bookmarks, setBookmarks] = useState(() => {
        const saved = localStorage.getItem('entertainment_bookmarks');
        return saved ? JSON.parse(saved) : [];
    });

    // Store full normalized objects so bookmarks render offline/across tab wipeouts
    const [bookmarkedItems, setBookmarkedItems] = useState(() => {
        const saved = localStorage.getItem('entertainment_bookmarked_items');
        return saved ? JSON.parse(saved) : [];
    });

    // Synchronize ID array references with hardware storage
    useEffect(() => {
        localStorage.setItem('entertainment_bookmarks', JSON.stringify(bookmarks));
    }, [bookmarks]);

    // Synchronize full catalog metadata objects with hardware storage
    useEffect(() => {
        localStorage.setItem('entertainment_bookmarked_items', JSON.stringify(bookmarkedItems));
    }, [bookmarkedItems]);

    // Global toggle action: manages both ID verification flags and structural layout object caches
    const toggleBookmark = (id) => {
        const stringId = id.toString();

        // Find full details from currently visible arrays before tab state resets
        const sourceItem = [...movies, ...trendingMovies].find(item => item.id === stringId);

        setBookmarks((prev) =>
            prev.includes(stringId) ? prev.filter((bId) => bId !== stringId) : [...prev, stringId]
        );

        setBookmarkedItems((prev) => {
            const isAlreadyBookmarked = prev.some(item => item.id === stringId);
            if (isAlreadyBookmarked) {
                return prev.filter(item => item.id !== stringId); // Remove object
            } else if (sourceItem) {
                return [...prev, sourceItem]; // Append full item details safely
            }
            return prev;
        });
    };

    // Resets layout arrays and page increments to restart infinite scrolling cleanly on tab/search adjustments
    useEffect(() => {
        setMovies([]);
        setPage(1);
        setHasMore(true);
    }, [searchQuery, activeTab]);

    const fetchOptions = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${ENV.tmdbToken}`
        }
    };

    useEffect(() => {
        const fetchTMDBData = async () => {
            setIsLoading(true);
            setErrorMessage('');
            try {
                // Fetch Trending upper row carousel content (ran only once if container is clear)
                if (activeTab === 'home' && searchQuery.trim() === '' && trendingMovies.length === 0) {
                    const trendingRes = await fetch('https://api.themoviedb.org/3/trending/all/day?language=en-US', fetchOptions);
                    const trendingData = await trendingRes.json();
                    if (trendingData.results) {
                        setTrendingMovies(trendingData.results.slice(0, 5).map(item => normalizeTMDBItem(item, 'backdrop')));
                    }
                }

                // Compile exact REST API URL targets based on active view requests
                let contentUrl = `https://api.themoviedb.org/3/trending/all/week?language=en-US&page=${page}`;

                if (activeTab === 'movies') {
                    contentUrl = `https://api.themoviedb.org/3/discover/movie?language=en-US&sort_by=popularity.desc&page=${page}`;
                } else if (activeTab === 'tv') {
                    contentUrl = `https://api.themoviedb.org/3/discover/tv?language=en-US&sort_by=popularity.desc&page=${page}`;
                }

                if (searchQuery.trim() !== '') {
                    contentUrl = `https://api.themoviedb.org/3/search/multi?query=${encodeURIComponent(searchQuery)}&language=en-US&page=${page}`;
                }

                const contentRes = await fetch(contentUrl, fetchOptions);
                const contentData = await contentRes.json();

                if (contentData.results && contentData.results.length > 0) {
                    const incomingItems = contentData.results.map(item => normalizeTMDBItem(item, 'poster'));

                    setMovies(prev => page === 1 ? incomingItems : [...prev, ...incomingItems]);

                    if (page >= contentData.total_pages) {
                        setHasMore(false);
                    }
                } else {
                    setHasMore(false);
                    if (page === 1) setMovies([]);
                }
            } catch (err) {
                setErrorMessage('Failed to connect to the TMDB streaming servers.');
            } finally {
                setIsLoading(false);
            }
        };

        const delayDebounceFn = setTimeout(() => {
            fetchTMDBData();
        }, 400);

        return () => clearTimeout(delayDebounceFn);
    }, [searchQuery, page, activeTab]);

    return (
        <AppContext.Provider value={{
            activeTab, setActiveTab, searchQuery, setSearchQuery,
            movies, trendingMovies, isLoading, errorMessage, bookmarks, toggleBookmark,
            page, setPage, hasMore, bookmarkedItems // Shared with application components
        }}>
            {children}
        </AppContext.Provider>
    );
}