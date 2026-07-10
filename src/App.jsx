import React, { useContext, useEffect, useRef } from 'react';
import { AppContext } from './AppContext';
import Sidebar from './components/Sidebar/Sidebar';
import SearchBar from './components/SearchBar/SearchBar';
import TrendingCarousel from './components/TrendingCarousel/TrendingCarousel';
import MediaCard from './components/MediaCard/MediaCard';
import styles from './App.module.scss';

export default function App() {
    const {
        activeTab, searchQuery, movies, isLoading, errorMessage,
        bookmarks, hasMore, setPage, bookmarkedItems
    } = useContext(AppContext);

    const observerTarget = useRef(null);

    // 🌟 FIX: Compute bookmark categories straight from persistent context objects
    const bookmarkedMovies = bookmarkedItems.filter(item => item.category === 'Movie');
    const bookmarkedTV = bookmarkedItems.filter(item => item.category === 'TV Series');

    // Intersection Observer: Monitors base viewport element to trigger page lazy-loading steps
    useEffect(() => {
        if (!hasMore || isLoading || activeTab === 'bookmarks') return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setPage(prevPage => prevPage + 1); // Increments context step to invoke fetch
                }
            },
            { threshold: 1.0 } // Element must be fully inside boundary to prevent early triggers
        );

        if (observerTarget.current) {
            observer.observe(observerTarget.current);
        }

        return () => {
            if (observerTarget.current) observer.unobserve(observerTarget.current);
        };
    }, [observerTarget, hasMore, isLoading, activeTab, setPage]);

    return (
        <div className={styles.appContainer}>
            <Sidebar />

            <main className={styles.mainLayout}>
                <SearchBar />

                {errorMessage && !isLoading && <p className={`${styles.statusText} ${styles.error}`}>⚠️ {errorMessage}</p>}

                {!errorMessage && (
                    <>
                        {/* Search Mode Interface Grid view */}
                        {searchQuery ? (
                            <div>
                                <h2 className={styles.sectionTitle}>Found results for '{searchQuery}'</h2>
                                <div className={styles.gridContainer}>
                                    {movies.map(item => <MediaCard key={item.id} item={item} />)}
                                </div>
                            </div>
                        ) : activeTab === 'bookmarks' ? (
                            /* Persistent Bookmarks Interface Partition Split Layout */
                            <div className={styles.bookmarksLayout}>
                                <div>
                                    <h2 className={styles.sectionTitle}>Bookmarked Movies</h2>
                                    {bookmarkedMovies.length > 0 ? (
                                        <div className={styles.gridContainer}>
                                            {bookmarkedMovies.map(item => <MediaCard key={item.id} item={item} />)}
                                        </div>
                                    ) : (
                                        <p className={styles.emptyState}>No bookmarked movies found.</p>
                                    )}
                                </div>

                                <div>
                                    <h2 className={styles.sectionTitle}>Bookmarked TV Series</h2>
                                    {bookmarkedTV.length > 0 ? (
                                        <div className={styles.gridContainer}>
                                            {bookmarkedTV.map(item => <MediaCard key={item.id} item={item} />)}
                                        </div>
                                    ) : (
                                        <p className={styles.emptyState}>No bookmarked TV series found.</p>
                                    )}
                                </div>
                            </div>
                        ) : (
                            /* Core Primary Dashboard Streams (Home Carousel + Global Paginated Grids) */
                            <>
                                {activeTab === 'home' && <TrendingCarousel />}
                                <div>
                                    <h2 className={styles.sectionTitle}>
                                        {activeTab === 'home' ? 'Recommended for you' : activeTab === 'movies' ? 'Movies' : 'TV Series'}
                                    </h2>
                                    <div className={styles.gridContainer}>
                                        {movies.map(item => (
                                            <MediaCard key={item.id} item={item} />
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Infinite Scroll Anchor Element Target Node */}
                        {activeTab !== 'bookmarks' && (
                            <div ref={observerTarget} className={styles.observer}>
                                {isLoading && <p className={styles.statusText}>Loading more content...</p>}
                                {!hasMore && <p className={styles.emptyState}>You've caught up! No more titles to display.</p>}
                            </div>
                        )}
                    </>
                )}
            </main>
        </div>
    );
}