import { useState, useEffect } from 'react';
import animeAPI from '../api/anime';
import SpotlightCarousel from '../components/SpotlightCarousel';
import AnimeGrid from '../components/AnimeGrid';
import Loading from '../components/Loading';
import './Home.css';

function Home() {
    const [homeData, setHomeData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [top10Tab, setTop10Tab] = useState('today');

    useEffect(() => {
        const fetchHomeData = async () => {
            try {
                setLoading(true);
                const response = await animeAPI.getHome();
                if (response.success) {
                    setHomeData(response.data);
                } else {
                    setError('Failed to load content');
                }
            } catch (err) {
                setError(err.message || 'Failed to load content');
            } finally {
                setLoading(false);
            }
        };

        fetchHomeData();
    }, []);

    if (loading) {
        return <Loading fullScreen />;
    }

    if (error) {
        return (
            <div className="error-container">
                <h2>Oops! Something went wrong</h2>
                <p>{error}</p>
                <button onClick={() => window.location.reload()} className="btn btn-primary">
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="home-page">
            {/* Spotlight Carousel */}
            <SpotlightCarousel items={homeData.spotlight} />

            <div className="container">
                {/* Trending */}
                {homeData.trending && (
                    <AnimeGrid
                        title="🔥 Trending Now"
                        items={homeData.trending}
                        horizontal
                        showRank
                    />
                )}

                {/* Top Airing */}
                {homeData.topAiring && (
                    <AnimeGrid
                        title="📺 Top Airing"
                        items={homeData.topAiring}
                        viewAllLink="/browse/top-airing"
                    />
                )}

                {/* Top 10 Section */}
                {homeData.top10 && (
                    <section className="top10-section">
                        <div className="section-header">
                            <h2 className="section-title">🏆 Top 10</h2>
                            <div className="top10-tabs">
                                <button
                                    className={`top10-tab ${top10Tab === 'today' ? 'active' : ''}`}
                                    onClick={() => setTop10Tab('today')}
                                >
                                    Today
                                </button>
                                <button
                                    className={`top10-tab ${top10Tab === 'week' ? 'active' : ''}`}
                                    onClick={() => setTop10Tab('week')}
                                >
                                    Week
                                </button>
                                <button
                                    className={`top10-tab ${top10Tab === 'month' ? 'active' : ''}`}
                                    onClick={() => setTop10Tab('month')}
                                >
                                    Month
                                </button>
                            </div>
                        </div>
                        <div className="top10-grid">
                            {homeData.top10[top10Tab]?.map((anime, index) => (
                                <a href={`/anime/${anime.id}`} key={anime.id} className="top10-item">
                                    <div className="top10-rank">
                                        <span>{index + 1}</span>
                                    </div>
                                    <img src={anime.poster} alt={anime.title} />
                                    <div className="top10-info">
                                        <h3>{anime.title}</h3>
                                        <div className="top10-meta">
                                            {anime.episodes && (
                                                <>
                                                    <span className="badge-sub">SUB: {anime.episodes.sub}</span>
                                                    {anime.episodes.dub > 0 && (
                                                        <span className="badge-dub">DUB: {anime.episodes.dub}</span>
                                                    )}
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </section>
                )}

                {/* Most Popular */}
                {homeData.mostPopular && (
                    <AnimeGrid
                        title="⭐ Most Popular"
                        items={homeData.mostPopular}
                        viewAllLink="/browse/most-popular"
                    />
                )}

                {/* Most Favorite */}
                {homeData.mostFavorite && (
                    <AnimeGrid
                        title="❤️ Most Favorite"
                        items={homeData.mostFavorite}
                        viewAllLink="/browse/most-favorite"
                    />
                )}

                {/* Latest Episodes */}
                {homeData.latestEpisode && (
                    <AnimeGrid
                        title="🆕 Latest Episodes"
                        items={homeData.latestEpisode}
                        horizontal
                        viewAllLink="/browse/recently-updated"
                    />
                )}

                {/* Latest Completed */}
                {homeData.latestCompleted && (
                    <AnimeGrid
                        title="✅ Latest Completed"
                        items={homeData.latestCompleted}
                        viewAllLink="/browse/completed"
                    />
                )}

                {/* Newly Added */}
                {homeData.newAdded && (
                    <AnimeGrid
                        title="✨ Newly Added"
                        items={homeData.newAdded}
                        horizontal
                        viewAllLink="/browse/recently-added"
                    />
                )}

                {/* Top Upcoming */}
                {homeData.topUpcoming && (
                    <AnimeGrid
                        title="📅 Top Upcoming"
                        items={homeData.topUpcoming}
                        viewAllLink="/browse/top-upcoming"
                    />
                )}
            </div>
        </div>
    );
}

export default Home;
