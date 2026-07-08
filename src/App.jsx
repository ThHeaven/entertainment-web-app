import React, { useContext } from 'react';
import { AppContext } from './AppContext';
import { mediaData } from './data';
import MediaCard from './MediaCard';
import styles from './App.module.scss';

export default function App() {
  const { activeTab, setActiveTab, searchQuery, setSearchQuery, bookmarks, toggleBookmark } = useContext(AppContext);

  // 1. Core Tab Filtering
  let filteredData = mediaData.filter(item => {
    if (activeTab === 'movies') return item.category === 'Movie';
    if (activeTab === 'tv') return item.category === 'TV Series';
    if (activeTab === 'bookmarks') return bookmarks.includes(item.id);
    return true;
  });

  // 2. Search Box Query Filter
  if (searchQuery.trim() !== '') {
    filteredData = filteredData.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // 3. Separate Bookmarked items by category
  const bookmarkedMovies = filteredData.filter(item => item.category === 'Movie');
  const bookmarkedTV = filteredData.filter(item => item.category === 'TV Series');

  const trendingItems = mediaData.filter(item => item.isTrending);

  return (
      <div className={styles.appContainer}>
        {/* Sidebar Navigation Control */}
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

        {/* Main Viewport */}
        <main className={styles.mainLayout}>
          <div className={styles.searchBar}>
            <span style={{ fontSize: '24px' }}>🔍</span>
            <input
                type="text"
                placeholder="Search for movies or TV series"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Carousel Trending */}
          {activeTab === 'home' && !searchQuery && (
              <div>
                <h2 className={styles.sectionTitle}>Trending</h2>
                <div className={styles.trendingScroll}>
                  {trendingItems.map(item => (
                      <div key={item.id} className={styles.trendingCard}>
                        <img src={item.thumbnail} alt={item.title} />
                        <button onClick={() => toggleBookmark(item.id)} className={styles.bookmarkBtn}>
                          {bookmarks.includes(item.id) ? '🔖' : '🏳️'}
                        </button>
                        <div style={{ position: 'absolute', bottom: '16px', left: '16px', background: 'rgba(0,0,0,0.4)', padding: '8px', borderRadius: '4px' }}>
                          <div className={styles.metaRow}>
                            <span>{item.year}</span> • <span>{item.category}</span> • <span>{item.rating}</span>
                          </div>
                          <h3 className={styles.mediaTitle}>{item.title}</h3>
                        </div>
                      </div>
                  ))}
                </div>
              </div>
          )}

          {/* Main Content grid */
            /* Searching Grid */
          }
          {searchQuery ? (
              <div>
                <h2 className={styles.sectionTitle}>Found {filteredData.length} results for '{searchQuery}'</h2>
                <div className={styles.gridContainer}>
                  {filteredData.map(item => (
                      <MediaCard key={item.id} item={item} bookmarks={bookmarks} toggleBookmark={toggleBookmark} styles={styles} />
                  ))}
                </div>
              </div>
          ) :/* Split grid for bookmarks */
              activeTab === 'bookmarks' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                <div>
                  <h2 className={styles.sectionTitle}>Bookmarked Movies</h2>
                  {bookmarkedMovies.length > 0 ? (
                      <div className={styles.gridContainer}>
                        {bookmarkedMovies.map(item => (
                            <MediaCard key={item.id} item={item} bookmarks={bookmarks} toggleBookmark={toggleBookmark} styles={styles} />
                        ))}
                      </div>
                  ) : (
                      <p style={{ color: '#5a698f' }}>No bookmarked movies found.</p>
                  )}
                </div>

                <div>
                  <h2 className={styles.sectionTitle}>Bookmarked TV Series</h2>
                  {bookmarkedTV.length > 0 ? (
                      <div className={styles.gridContainer}>
                        {bookmarkedTV.map(item => (
                            <MediaCard key={item.id} item={item} bookmarks={bookmarks} toggleBookmark={toggleBookmark} styles={styles} />
                        ))}
                      </div>
                  ) : (
                      <p style={{ color: '#5a698f' }}>No bookmarked TV series found.</p>
                  )}
                </div>
              </div>
          ) : /* General grid */(
              <div>
                <h2 className={styles.sectionTitle}>
                  {activeTab === 'home' ? 'Recommended for you' : activeTab === 'movies' ? 'Movies' : 'TV Series'}
                </h2>
                <div className={styles.gridContainer}>
                  {filteredData.map(item => (
                      <MediaCard key={item.id} item={item} bookmarks={bookmarks} toggleBookmark={toggleBookmark} styles={styles} />
                  ))}
                </div>
              </div>
          )}
        </main>
      </div>
  );
}