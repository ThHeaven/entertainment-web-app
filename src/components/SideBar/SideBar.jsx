import React, {useContext} from 'react';
import {AppContext} from "../../AppContext.jsx";
import styles from "./SideBar.module.scss";

export default function SideBar() {
    const { activeTab, setActiveTab } = useContext(AppContext);
    return (
        <aside className={styles.sidebar}>
            <div className={styles.logo}>🎬</div>
            <nav className={styles.navLinks}>
                <button onClick={() => setActiveTab('home')} className={activeTab === 'home' ? styles.active : ''}>🔳</button>
                <button onClick={() => setActiveTab('movies')} className={activeTab === 'movies' ? styles.active : ''}>🎞️</button>
                <button onClick={() => setActiveTab('tv')} className={activeTab === 'tv' ? styles.active : ''}>📺</button>
                <button onClick={() => setActiveTab('bookmarks')} className={activeTab === 'bookmarks' ? styles.active : ''}>🔖</button>
            </nav>
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" alt="Avatar" className={styles.avatar} />
        </aside>
    );
}