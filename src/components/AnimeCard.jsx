import { Link } from 'react-router-dom';
import './AnimeCard.css';

function AnimeCard({ anime, showRank = false, size = 'normal' }) {
    const { id, title, poster, type, quality, episodes, rank } = anime;

    return (
        <Link to={`/anime/${id}`} className={`anime-card ${size}`}>
            <div className="anime-card-poster">
                <img
                    src={poster}
                    alt={title}
                    loading="lazy"
                    onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/300x400/151520/7c3aed?text=No+Image';
                    }}
                />

                <div className="anime-card-overlay">
                    <div className="play-icon">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    </div>
                </div>

                {showRank && rank && (
                    <div className="anime-card-rank">
                        <span>{rank}</span>
                    </div>
                )}

                <div className="anime-card-badges">
                    {type && <span className="badge badge-type">{type}</span>}
                    {quality && <span className="badge badge-quality">{quality}</span>}
                </div>

                {episodes && (
                    <div className="anime-card-episodes">
                        {episodes.sub > 0 && (
                            <span className="ep-badge sub">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M3 5v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2H5c-1.11 0-2 .9-2 2zm12 4c0 1.66-1.34 3-3 3s-3-1.34-3-3 1.34-3 3-3 3 1.34 3 3zm-6 6c0-2 4-3.1 6-3.1s6 1.1 6 3.1v1H9v-1z" />
                                </svg>
                                {episodes.sub}
                            </span>
                        )}
                        {episodes.dub > 0 && (
                            <span className="ep-badge dub">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 15c1.66 0 3-1.34 3-3V6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm-1 1.93c-3.94-.49-7-3.85-7-7.93h2c0 2.76 2.24 5 5 5s5-2.24 5-5h2c0 4.08-3.06 7.44-7 7.93V22h-2v-5.07z" />
                                </svg>
                                {episodes.dub}
                            </span>
                        )}
                    </div>
                )}
            </div>

            <div className="anime-card-info">
                <h3 className="anime-card-title">{title}</h3>
            </div>
        </Link>
    );
}

export default AnimeCard;
