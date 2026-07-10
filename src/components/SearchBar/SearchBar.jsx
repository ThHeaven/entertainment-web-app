import React, {useContext} from 'react';
import {AppContext} from "../../AppContext.jsx";
import styles from "./SearchBar.module.scss";

export default function SearchBar() {
    const { searchQuery, setSearchQuery } = useContext(AppContext);
    return (
        <div className={styles.searchBar}>
            <span>🔍</span>
            <input
                type="text"
                placeholder="Search for movies or TV series"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
        </div>
    );
}