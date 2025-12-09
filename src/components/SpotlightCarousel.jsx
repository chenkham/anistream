import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './SpotlightCarousel.css';

function SpotlightCarousel({ items = [] }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const intervalRef = useRef(null);

    useEffect(() => {
        if (isAutoPlaying && items.length > 1) {
            intervalRef.current = setInterval(() => {
                setCurrentIndex((prev) => (prev + 1) % items.length);
            }, 6000);
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isAutoPlaying, items.length]);

    const goToSlide = (index) => {
        setCurrentIndex(index);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 10000);
    };

    const goToPrev = () => {
        setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 10000);
    };

    const goToNext = () => {
        setCurrentIndex((prev) => (prev + 1) % items.length);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 10000);
    };

    if (!items.length) return null;

    const currentItem = items[currentIndex];

    return (
        <div className="spotlight">
            <div className="spotlight-slides">
                {items.map((item, index) => (
                    <div
                        key={item.id}
                        className={`spotlight-slide ${index === currentIndex ? 'active' : ''}`}
                        style={{ backgroundImage: `url(${item.poster})` }}
                    >
                        <div className="spotlight-overlay" />
                    </div>
                ))}
            </div>

            <div className="spotlight-content">
                <div className="container">
                    <div className="spotlight-info">
                        <div className="spotlight-rank">
                            <span className="rank-badge">#{currentItem.rank}</span>
                            <span className="rank-label">Spotlight</span>
                        </div>

                        <h1 className="spotlight-title">{currentItem.title}</h1>

                        <div className="spotlight-meta">
                            {currentItem.type && (
                                <span className="meta-item badge-primary">{currentItem.type}</span>
                            )}
                            {currentItem.quality && (
                                <span className="meta-item badge-secondary">{currentItem.quality}</span>
                            )}
                            {currentItem.duration && (
                                <span className="meta-item">{currentItem.duration}</span>
                            )}
                            {currentItem.episodes && (
                                <>
                                    <span className="meta-item badge-sub">SUB: {currentItem.episodes.sub}</span>
                                    {currentItem.episodes.dub > 0 && (
                                        <span className="meta-item badge-dub">DUB: {currentItem.episodes.dub}</span>
                                    )}
                                </>
                            )}
                        </div>

                        <p className="spotlight-synopsis">
                            {currentItem.synopsis?.length > 280
                                ? currentItem.synopsis.substring(0, 280) + '...'
                                : currentItem.synopsis}
                        </p>

                        <div className="spotlight-actions">
                            <Link to={`/anime/${currentItem.id}`} className="btn btn-primary">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M8 5v14l11-7z" />
                                </svg>
                                Watch Now
                            </Link>
                            <Link to={`/anime/${currentItem.id}`} className="btn btn-secondary">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10" />
                                    <line x1="12" y1="16" x2="12" y2="12" />
                                    <line x1="12" y1="8" x2="12.01" y2="8" />
                                </svg>
                                More Info
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <button className="spotlight-nav spotlight-prev" onClick={goToPrev}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="15 18 9 12 15 6" />
                </svg>
            </button>

            <button className="spotlight-nav spotlight-next" onClick={goToNext}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6" />
                </svg>
            </button>

            <div className="spotlight-dots">
                {items.map((_, index) => (
                    <button
                        key={index}
                        className={`spotlight-dot ${index === currentIndex ? 'active' : ''}`}
                        onClick={() => goToSlide(index)}
                    />
                ))}
            </div>

            <div className="spotlight-progress">
                <div
                    className="spotlight-progress-bar"
                    style={{ animationDuration: isAutoPlaying ? '6s' : '0s' }}
                    key={currentIndex}
                />
            </div>
        </div>
    );
}

export default SpotlightCarousel;
