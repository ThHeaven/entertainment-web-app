import React, { useContext } from 'react';
import { AppContext } from '../../AppContext';
import styles from './MediaCard.module.scss';

export default function MediaCard({ item }) {
    const { bookmarks, toggleBookmark } = useContext(AppContext);

    return (
        <div className={styles.regularCard}>
            <div className={styles.imageWrapper}>
                <img src={item.thumbnail} alt={item.title} />
                <button onClick={() => toggleBookmark(item.id)} className={styles.bookmarkBtn}>
                    {bookmarks.includes(item.id) ? '🔖' : '🏳️'}
                </button>
            </div>
            <div className={styles.metaRow}>
                <span>{item.year}</span> • <span>{item.category}</span> • <span>{item.rating}</span>
            </div>
            <h3 className={styles.mediaTitle}>{item.title}</h3>
        </div>
    );
}