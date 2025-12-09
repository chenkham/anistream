import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import animeAPI from '../api/anime';
import Loading from '../components/Loading';
import './AnimeDetail.css';

function AnimeDetail() {
    const { id } = useParams();
    const [anime, setAnime] = useState(null);
    const [episodes, setEpisodes] = useState([]);
    const [characters, setCharacters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showAllSynopsis, setShowAllSynopsis] = useState(false);
    const [activeTab, setActiveTab] = useState('episodes');

    useEffect(() => {
        const fetchAnimeData = async () => {
            try {
                setLoading(true);
                setError(null);

                const [animeRes, episodesRes, charactersRes] = await Promise.all([
                    animeAPI.getAnimeDetail(id),
                    animeAPI.getEpisodes(id),
                    animeAPI.getCharacters(id)
                ]);

                if (animeRes.success) {
                    setAnime(animeRes.data);
                } else {
                    setError('Failed to load anime details');
                }

                if (episodesRes.success) {
                    setEpisodes(episodesRes.data || []);
                }

                if (charactersRes.success) {
                    setCharacters(charactersRes.data || []);
                }
            } catch (err) {
                setError(err.message || 'Failed to load anime details');
            } finally {
                setLoading(false);
            }
        };

        fetchAnimeData();
        window.scrollTo(0, 0);
    }, [id]);

    if (loading) {
        return <Loading fullScreen />;
    }

    if (error || !anime) {
        return (
            <div className="error-container">
                <h2>Oops! Something went wrong</h2>
                <p>{error || 'Anime not found'}</p>
                <Link to="/" className="btn btn-primary">Go Home</Link>
            </div>
        );
    }

    // API returns data in different structures, handle both
    const info = anime.info || anime;
    const moreInfo = anime.moreInfo || {};
    const synopsis = info.description || info.synopsis || anime.synopsis || 'No description available.';
    const poster = info.poster || anime.poster;
    const title = info.name || anime.title;
    const altTitle = info.jname || anime.alternativeTitle || anime.japanese;
    const genres = moreInfo.genres || anime.genres || [];
    const studios = moreInfo.studios || anime.studios || [];
    const producers = moreInfo.producers || anime.producers || [];
    const related = anime.relatedAnimes || anime.related || [];
    const recommended = anime.recommendedAnimes || anime.recommended || [];
    const seasons = anime.seasons || anime.moreSeasons || [];

    return (
        <div className="anime-detail-page">
            {/* Hero Section */}
            <div
                className="anime-hero"
                style={{
                    backgroundImage: `url(${poster})`
                }}
            >
                <div className="hero-overlay" />
                <div className="container hero-content">
                    <div className="anime-poster">
                        <img src={poster} alt={title} />
                    </div>
                    <div className="anime-info">
                        <h1 className="anime-title">{title}</h1>

                        {altTitle && (
                            <p className="anime-alt-title">{altTitle}</p>
                        )}

                        <div className="anime-meta">
                            {(info.stats?.type || anime.type) && (
                                <span className="meta-badge type">{info.stats?.type || anime.type}</span>
                            )}
                            {(info.stats?.quality || anime.quality) && (
                                <span className="meta-badge quality">{info.stats?.quality || anime.quality}</span>
                            )}
                            {(info.stats?.episodes?.sub || anime.episodes?.sub) > 0 && (
                                <span className="meta-badge sub">SUB: {info.stats?.episodes?.sub || anime.episodes?.sub}</span>
                            )}
                            {(info.stats?.episodes?.dub || anime.episodes?.dub) > 0 && (
                                <span className="meta-badge dub">DUB: {info.stats?.episodes?.dub || anime.episodes?.dub}</span>
                            )}
                            {(info.stats?.rating || anime.rating) && (
                                <span className="meta-badge rating">{info.stats?.rating || anime.rating}</span>
                            )}
                            {anime.MAL_score && (
                                <span className="meta-badge score">★ {anime.MAL_score}</span>
                            )}
                        </div>

                        <div className="anime-synopsis">
                            <p className={showAllSynopsis ? '' : 'truncated'}>
                                {synopsis}
                            </p>
                            {synopsis.length > 300 && (
                                <button
                                    className="show-more"
                                    onClick={() => setShowAllSynopsis(!showAllSynopsis)}
                                >
                                    {showAllSynopsis ? 'Show Less' : 'Show More'}
                                </button>
                            )}
                        </div>

                        <div className="anime-actions">
                            {episodes.length > 0 && (
                                <Link
                                    to={`/watch/${id}/${encodeURIComponent(episodes[0].id)}`}
                                    className="btn btn-primary"
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M8 5v14l11-7z" />
                                    </svg>
                                    Watch Now
                                </Link>
                            )}
                            <button className="btn btn-secondary">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                                </svg>
                                Add to List
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container">
                {/* Tab Navigation */}
                <div className="detail-tabs">
                    <button
                        className={`tab-btn ${activeTab === 'episodes' ? 'active' : ''}`}
                        onClick={() => setActiveTab('episodes')}
                    >
                        Episodes ({episodes.length})
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'characters' ? 'active' : ''}`}
                        onClick={() => setActiveTab('characters')}
                    >
                        Characters ({characters.length})
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'related' ? 'active' : ''}`}
                        onClick={() => setActiveTab('related')}
                    >
                        Related
                    </button>
                </div>

                {/* Info Grid */}
                <div className="detail-grid">
                    <div className="detail-main">
                        {/* Episodes Tab */}
                        {activeTab === 'episodes' && episodes.length > 0 && (
                            <section className="detail-section">
                                <div className="episodes-grid">
                                    {episodes.map((ep) => (
                                        <Link
                                            key={ep.id}
                                            to={`/watch/${id}/${encodeURIComponent(ep.id)}`}
                                            className={`episode-card ${ep.isFiller ? 'filler' : ''}`}
                                        >
                                            <span className="episode-number">EP {ep.episodeNumber}</span>
                                            {ep.title && ep.title !== `Episode ${ep.episodeNumber}` && (
                                                <span className="episode-title">{ep.title}</span>
                                            )}
                                            {ep.isFiller && <span className="filler-badge">Filler</span>}
                                        </Link>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Characters Tab */}
                        {activeTab === 'characters' && (
                            <section className="detail-section">
                                {characters.length > 0 ? (
                                    <div className="characters-grid">
                                        {characters.map((char, index) => (
                                            <div key={char.id || index} className="character-card">
                                                <div className="character-image">
                                                    <img
                                                        src={char.poster || char.image || '/placeholder-character.jpg'}
                                                        alt={char.name}
                                                    />
                                                </div>
                                                <div className="character-info">
                                                    <h4 className="character-name">{char.name}</h4>
                                                    <span className="character-role">{char.cast || char.role || 'Character'}</span>
                                                </div>
                                                {char.voiceActors && char.voiceActors.length > 0 && (
                                                    <div className="voice-actor">
                                                        <img
                                                            src={char.voiceActors[0].poster || char.voiceActors[0].image}
                                                            alt={char.voiceActors[0].name}
                                                        />
                                                        <div className="va-info">
                                                            <span className="va-name">{char.voiceActors[0].name}</span>
                                                            <span className="va-lang">{char.voiceActors[0].cast || 'Japanese'}</span>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="no-content">
                                        <p>No character information available.</p>
                                    </div>
                                )}
                            </section>
                        )}

                        {/* Related Tab */}
                        {activeTab === 'related' && (
                            <section className="detail-section">
                                {/* Seasons */}
                                {seasons.length > 0 && (
                                    <div className="subsection">
                                        <h3 className="subsection-title">Seasons</h3>
                                        <div className="seasons-list">
                                            {seasons.map((season) => (
                                                <Link
                                                    key={season.id}
                                                    to={`/anime/${season.id}`}
                                                    className={`season-item ${season.isCurrent ? 'current' : ''}`}
                                                >
                                                    <img src={season.poster} alt={season.name || season.title} />
                                                    <span>{season.name || season.title}</span>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Related Anime */}
                                {related.length > 0 && (
                                    <div className="subsection">
                                        <h3 className="subsection-title">Related Anime</h3>
                                        <div className="related-grid">
                                            {related.slice(0, 12).map((rel) => (
                                                <Link
                                                    key={rel.id}
                                                    to={`/anime/${rel.id}`}
                                                    className="related-item"
                                                >
                                                    <img src={rel.poster} alt={rel.name || rel.title} />
                                                    <div className="related-info">
                                                        <h4>{rel.name || rel.title}</h4>
                                                        <span>{rel.type}</span>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {seasons.length === 0 && related.length === 0 && (
                                    <div className="no-content">
                                        <p>No related content available.</p>
                                    </div>
                                )}
                            </section>
                        )}
                    </div>

                    {/* Sidebar */}
                    <aside className="detail-sidebar">
                        <div className="info-card">
                            <h3>Information</h3>
                            <div className="info-list">
                                {(moreInfo.aired || anime.aired?.from) && (
                                    <div className="info-item">
                                        <span className="info-label">Aired</span>
                                        <span className="info-value">
                                            {moreInfo.aired || `${anime.aired?.from}${anime.aired?.to ? ` to ${anime.aired.to}` : ''}`}
                                        </span>
                                    </div>
                                )}
                                {(moreInfo.premiered || anime.premiered) && (
                                    <div className="info-item">
                                        <span className="info-label">Premiered</span>
                                        <span className="info-value">{moreInfo.premiered || anime.premiered}</span>
                                    </div>
                                )}
                                {(moreInfo.status || anime.status) && (
                                    <div className="info-item">
                                        <span className="info-label">Status</span>
                                        <span className="info-value">{moreInfo.status || anime.status}</span>
                                    </div>
                                )}
                                {(moreInfo.duration || anime.duration) && (
                                    <div className="info-item">
                                        <span className="info-label">Duration</span>
                                        <span className="info-value">{moreInfo.duration || anime.duration}</span>
                                    </div>
                                )}
                                {(moreInfo.malscore || anime.MAL_score) && (
                                    <div className="info-item">
                                        <span className="info-label">MAL Score</span>
                                        <span className="info-value score">{moreInfo.malscore || anime.MAL_score}</span>
                                    </div>
                                )}
                                {studios.length > 0 && (
                                    <div className="info-item">
                                        <span className="info-label">Studios</span>
                                        <span className="info-value">
                                            {Array.isArray(studios) ? studios.join(', ') : studios}
                                        </span>
                                    </div>
                                )}
                                {producers.length > 0 && (
                                    <div className="info-item">
                                        <span className="info-label">Producers</span>
                                        <span className="info-value">
                                            {Array.isArray(producers) ? producers.join(', ') : producers}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Genres */}
                            {genres.length > 0 && (
                                <div className="genres-section">
                                    <h4>Genres</h4>
                                    <div className="genres-list">
                                        {genres.map((genre) => (
                                            <Link
                                                key={genre}
                                                to={`/genre/${genre.toLowerCase().replace(/\s+/g, '-')}`}
                                                className="genre-tag"
                                            >
                                                {genre}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </aside>
                </div>

                {/* Recommended */}
                {recommended.length > 0 && (
                    <section className="detail-section recommended-section">
                        <h2 className="section-title">Recommended For You</h2>
                        <div className="recommended-grid">
                            {recommended.slice(0, 6).map((rec) => (
                                <Link
                                    key={rec.id}
                                    to={`/anime/${rec.id}`}
                                    className="recommended-item"
                                >
                                    <img src={rec.poster} alt={rec.name || rec.title} />
                                    <div className="recommended-overlay">
                                        <h4>{rec.name || rec.title}</h4>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}

export default AnimeDetail;
