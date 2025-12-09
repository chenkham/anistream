import { useState, useEffect } from 'react';
import { Link, useParams, useSearchParams, useLocation } from 'react-router-dom';
import animeAPI from '../api/anime';
import Loading from '../components/Loading';
import './Watch.css';

function Watch() {
    const { animeId } = useParams();
    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();
    const [anime, setAnime] = useState(null);
    const [episodes, setEpisodes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const type = searchParams.get('type') || 'sub';
    const server = searchParams.get('server') || 'hd-2';

    // Extract episodeId from the URL path (everything after /watch/animeId/)
    const pathParts = location.pathname.split(`/watch/${animeId}/`);
    const rawEpisodeId = pathParts[1] || '';
    const decodedEpisodeId = decodeURIComponent(rawEpisodeId);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                setError(null);

                const [animeRes, episodesRes] = await Promise.all([
                    animeAPI.getAnimeDetail(animeId),
                    animeAPI.getEpisodes(animeId)
                ]);

                if (animeRes.success) {
                    setAnime(animeRes.data);
                }

                if (episodesRes.success) {
                    setEpisodes(episodesRes.data || []);
                }
            } catch (err) {
                setError(err.message || 'Failed to load episode');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [animeId]);

    // Find current episode
    const currentEpisode = episodes.find((ep) => ep.id === decodedEpisodeId);
    const currentIndex = episodes.findIndex((ep) => ep.id === decodedEpisodeId);
    const prevEpisode = currentIndex > 0 ? episodes[currentIndex - 1] : null;
    const nextEpisode = currentIndex < episodes.length - 1 ? episodes[currentIndex + 1] : null;

    const handleTypeChange = (newType) => {
        setSearchParams({ type: newType, server });
    };

    const handleServerChange = (newServer) => {
        setSearchParams({ type, server: newServer });
    };

    // Use the embed endpoint for video playback
    const embedUrl = animeAPI.getEmbedUrl(decodedEpisodeId, type, server);

    if (loading) {
        return <Loading fullScreen />;
    }

    if (error) {
        return (
            <div className="error-container">
                <h2>Oops! Something went wrong</h2>
                <p>{error}</p>
                <Link to={`/anime/${animeId}`} className="btn btn-primary">
                    Back to Anime
                </Link>
            </div>
        );
    }

    const info = anime?.info || anime;

    return (
        <div className="watch-page">
            <div className="watch-container">
                {/* Player Section */}
                <div className="player-section">
                    <div className="video-player">
                        <iframe
                            src={embedUrl}
                            allowFullScreen
                            allow="autoplay; fullscreen; picture-in-picture"
                            title={`${info?.name || info?.title || 'Anime'} - Episode ${currentEpisode?.episodeNumber || ''}`}
                        />
                    </div>

                    {/* Controls */}
                    <div className="player-controls">
                        <div className="episode-info">
                            <Link to={`/anime/${animeId}`} className="anime-name">
                                {info?.name || info?.title || 'Loading...'}
                            </Link>
                            <span className="episode-title">
                                Episode {currentEpisode?.episodeNumber}
                                {currentEpisode?.title && `: ${currentEpisode.title}`}
                            </span>
                        </div>

                        <div className="control-options">
                            {/* Type Toggle */}
                            <div className="option-group">
                                <span className="option-label">Audio:</span>
                                <div className="toggle-buttons">
                                    <button
                                        className={`toggle-btn ${type === 'sub' ? 'active' : ''}`}
                                        onClick={() => handleTypeChange('sub')}
                                    >
                                        SUB
                                    </button>
                                    <button
                                        className={`toggle-btn ${type === 'dub' ? 'active' : ''}`}
                                        onClick={() => handleTypeChange('dub')}
                                    >
                                        DUB
                                    </button>
                                </div>
                            </div>

                            {/* Server Selection */}
                            <div className="option-group">
                                <span className="option-label">Server:</span>
                                <div className="toggle-buttons">
                                    <button
                                        className={`toggle-btn ${server === 'hd-1' ? 'active' : ''}`}
                                        onClick={() => handleServerChange('hd-1')}
                                    >
                                        HD-1
                                    </button>
                                    <button
                                        className={`toggle-btn ${server === 'hd-2' ? 'active' : ''}`}
                                        onClick={() => handleServerChange('hd-2')}
                                    >
                                        HD-2
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Episode Navigation */}
                    <div className="episode-nav">
                        {prevEpisode ? (
                            <Link
                                to={`/watch/${animeId}/${encodeURIComponent(prevEpisode.id)}`}
                                className="nav-btn prev"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="15 18 9 12 15 6" />
                                </svg>
                                Previous Episode
                            </Link>
                        ) : (
                            <div />
                        )}

                        {nextEpisode ? (
                            <Link
                                to={`/watch/${animeId}/${encodeURIComponent(nextEpisode.id)}`}
                                className="nav-btn next"
                            >
                                Next Episode
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="9 18 15 12 9 6" />
                                </svg>
                            </Link>
                        ) : (
                            <div />
                        )}
                    </div>
                </div>

                {/* Episodes Sidebar */}
                <aside className="episodes-sidebar">
                    <div className="sidebar-header">
                        <h3>Episodes</h3>
                        <span className="episode-count">{episodes.length} Episodes</span>
                    </div>

                    <div className="episodes-list">
                        {episodes.map((ep) => {
                            const isActive = ep.id === decodedEpisodeId;
                            return (
                                <Link
                                    key={ep.id}
                                    to={`/watch/${animeId}/${encodeURIComponent(ep.id)}`}
                                    className={`episode-item ${isActive ? 'active' : ''} ${ep.isFiller ? 'filler' : ''}`}
                                >
                                    <span className="ep-number">{ep.episodeNumber}</span>
                                    <span className="ep-title">
                                        {ep.title || `Episode ${ep.episodeNumber}`}
                                    </span>
                                    {ep.isFiller && <span className="filler-tag">Filler</span>}
                                    {isActive && (
                                        <span className="now-playing">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M8 5v14l11-7z" />
                                            </svg>
                                        </span>
                                    )}
                                </Link>
                            );
                        })}
                    </div>
                </aside>
            </div>
        </div>
    );
}

export default Watch;
