import { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import animeAPI from '../api/anime';
import AnimeCard from '../components/AnimeCard';
import Pagination from '../components/Pagination';
import Loading from '../components/Loading';
import './Browse.css';

const categoryConfig = {
    'top-airing': { title: 'Top Airing', fetch: animeAPI.getTopAiring },
    'most-popular': { title: 'Most Popular', fetch: animeAPI.getMostPopular },
    'most-favorite': { title: 'Most Favorite', fetch: animeAPI.getMostFavorite },
    'completed': { title: 'Completed', fetch: animeAPI.getCompleted },
    'recently-added': { title: 'Recently Added', fetch: animeAPI.getRecentlyAdded },
    'recently-updated': { title: 'Recently Updated', fetch: animeAPI.getRecentlyUpdated },
    'top-upcoming': { title: 'Top Upcoming', fetch: animeAPI.getTopUpcoming },
    'subbed-anime': { title: 'Subbed Anime', fetch: animeAPI.getSubbed },
    'dubbed-anime': { title: 'Dubbed Anime', fetch: animeAPI.getDubbed },
    'movie': { title: 'Movies', fetch: animeAPI.getMovies },
    'tv': { title: 'TV Series', fetch: animeAPI.getTV },
    'ova': { title: 'OVA', fetch: animeAPI.getOVA },
    'ona': { title: 'ONA', fetch: animeAPI.getONA },
    'special': { title: 'Specials', fetch: animeAPI.getSpecial },
};

function Browse() {
    const { category } = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    const [animes, setAnimes] = useState([]);
    const [pagination, setPagination] = useState({ current: 1, total: 1 });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const currentPage = parseInt(searchParams.get('page')) || 1;
    const config = categoryConfig[category] || categoryConfig['top-airing'];

    useEffect(() => {
        const fetchAnimes = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await config.fetch(currentPage);

                if (response.success) {
                    setAnimes(response.data.animes || response.data || []);
                    setPagination({
                        current: response.data.currentPage || currentPage,
                        total: response.data.totalPages || 1
                    });
                } else {
                    setError('Failed to load anime list');
                }
            } catch (err) {
                setError(err.message || 'Failed to load anime list');
            } finally {
                setLoading(false);
            }
        };

        fetchAnimes();
        window.scrollTo(0, 0);
    }, [category, currentPage]);

    const handlePageChange = (page) => {
        setSearchParams({ page: page.toString() });
    };

    if (loading) {
        return (
            <div className="browse-page">
                <div className="container">
                    <div className="browse-header">
                        <h1 className="browse-title gradient-text">{config.title}</h1>
                    </div>
                    <Loading />
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="browse-page">
                <div className="container">
                    <div className="error-container">
                        <h2>Oops! Something went wrong</h2>
                        <p>{error}</p>
                        <button onClick={() => window.location.reload()} className="btn btn-primary">
                            Try Again
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="browse-page">
            <div className="container">
                <div className="browse-header">
                    <h1 className="browse-title gradient-text">{config.title}</h1>
                    <p className="browse-count">{animes.length} anime found</p>
                </div>

                <div className="browse-grid">
                    {animes.map((anime) => (
                        <AnimeCard key={anime.id} anime={anime} />
                    ))}
                </div>

                {animes.length === 0 && (
                    <div className="no-results">
                        <p>No anime found in this category.</p>
                    </div>
                )}

                <Pagination
                    currentPage={pagination.current}
                    totalPages={pagination.total}
                    onPageChange={handlePageChange}
                />
            </div>
        </div>
    );
}

export default Browse;
