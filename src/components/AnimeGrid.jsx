import { useRef } from 'react';
import { Link } from 'react-router-dom';
import AnimeCard from './AnimeCard';
import './AnimeGrid.css';

function AnimeGrid({
    title,
    items = [],
    viewAllLink = null,
    horizontal = false,
    showRank = false,
    loading = false
}) {
    const scrollRef = useRef(null);

    const scrollLeft = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
        }
    };

    const scrollRight = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
        }
    };

    if (loading) {
        return (
            <section className="anime-section">
                <div className="section-header">
                    <h2 className="section-title">{title}</h2>
                </div>
                <div className={`anime-grid ${horizontal ? 'horizontal' : ''}`}>
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="anime-card-skeleton">
                            <div className="skeleton poster-skeleton" />
                            <div className="skeleton title-skeleton" />
                        </div>
                    ))}
                </div>
            </section>
        );
    }

    return (
        <section className="anime-section">
            <div className="section-header">
                <h2 className="section-title">{title}</h2>
                {viewAllLink && (
                    <Link to={viewAllLink} className="section-link">
                        View All
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </Link>
                )}
            </div>

            {horizontal ? (
                <div className="horizontal-scroll-container">
                    <button className="scroll-btn scroll-left" onClick={scrollLeft}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="15 18 9 12 15 6" />
                        </svg>
                    </button>

                    <div className="anime-grid horizontal hide-scrollbar" ref={scrollRef}>
                        {items.map((anime, index) => (
                            <AnimeCard
                                key={anime.id}
                                anime={anime}
                                showRank={showRank}
                            />
                        ))}
                    </div>

                    <button className="scroll-btn scroll-right" onClick={scrollRight}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="9 18 15 12 9 6" />
                        </svg>
                    </button>
                </div>
            ) : (
                <div className="anime-grid">
                    {items.map((anime, index) => (
                        <AnimeCard
                            key={anime.id}
                            anime={anime}
                            showRank={showRank}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}

export default AnimeGrid;
