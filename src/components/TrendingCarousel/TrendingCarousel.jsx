import React, { useContext } from 'react';
import { AppContext } from '../../AppContext';
import styles from './TrendingCarousel.module.scss';

export default function TrendingCarousel() {
    const { trendingMovies, bookmarks, toggleBookmark } = useContext(AppContext);

    if (!trendingMovies || trendingMovies.length === 0) return null;

    return (
        <div className={styles.trendingSection}>
            <h2 className={styles.carouselTitle}>Trending Today</h2>
            <div className={styles.trendingScroll}>
                {trendingMovies.map(item => (
                    <div key={item.id} className={styles.trendingCard}>
                        <img src={item.thumbnail} alt={item.title} />
                        <button onClick={() => toggleBookmark(item.id)} className={styles.bookmarkBtn}>
                            {bookmarks.includes(item.id) ? '🔖' : '🏳️'}
                        </button>
                        <div className={styles.infoOverlay}>
                            <div className={styles.metaRow}>
                                <span>{item.year}</span> • <span>{item.category}</span> • <span>{item.rating}</span>
                            </div>
                            <h3 className={styles.mediaTitle}>{item.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}