import { useState, useEffect } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import animeAPI from '../api/anime';
import AnimeCard from '../components/AnimeCard';
import Pagination from '../components/Pagination';
import Loading from '../components/Loading';
import './Genre.css';

const allGenres = [
    'action', 'adventure', 'cars', 'comedy', 'dementia', 'demons',
    'drama', 'ecchi', 'fantasy', 'game', 'harem', 'historical',
    'horror', 'isekai', 'josei', 'kids', 'magic', 'martial arts',
    'mecha', 'military', 'music', 'mystery', 'parody', 'police',
    'psychological', 'romance', 'samurai', 'school', 'sci-fi', 'seinen',
    'shoujo', 'shoujo ai', 'shounen', 'shounen ai', 'slice of life',
    'space', 'sports', 'super power', 'supernatural', 'thriller', 'vampire'
];

function Genre() {
    const { genre } = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    const [animes, setAnimes] = useState([]);
    const [pagination, setPagination] = useState({ current: 1, total: 1 });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const currentPage = parseInt(searchParams.get('page')) || 1;

    useEffect(() => {
        if (!genre) {
            setLoading(false);
            return;
        }

        const fetchGenreAnime = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await animeAPI.getGenreAnime(genre, currentPage);

                if (response.success) {
                    setAnimes(response.data.animes || response.data || []);
                    setPagination({
                        current: response.data.currentPage || currentPage,
                        total: response.data.totalPages || 1
                    });
                } else {
                    setError('Failed to load anime');
                }
            } catch (err) {
                setError(err.message || 'Failed to load anime');
            } finally {
                setLoading(false);
            }
        };

        fetchGenreAnime();
        window.scrollTo(0, 0);
    }, [genre, currentPage]);

    const handlePageChange = (page) => {
        setSearchParams({ page: page.toString() });
    };

    // Show genre selection if no genre is selected
    if (!genre) {
        return (
            <div className="genre-page">
                <div className="container">
                    <div className="genre-header">
                        <h1 className="gradient-text">Browse by Genre</h1>
                        <p>Select a genre to explore anime</p>
                    </div>

                    <div className="genres-grid">
                        {allGenres.map((g) => (
                            <Link key={g} to={`/genre/${g}`} className="genre-card">
                                <span className="genre-name">{g}</span>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="9 18 15 12 9 6" />
                                </svg>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="genre-page">
            <div className="container">
                <div className="genre-header">
                    <div className="breadcrumb">
                        <Link to="/genres">Genres</Link>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="9 18 15 12 9 6" />
                        </svg>
                        <span className="current">{genre}</span>
                    </div>
                    <h1 className="gradient-text capitalize">{genre} Anime</h1>
                </div>

                {loading ? (
                    <Loading />
                ) : error ? (
                    <div className="error-message">
                        <p>{error}</p>
                        <button onClick={() => window.location.reload()} className="btn btn-primary">
                            Try Again
                        </button>
                    </div>
                ) : animes.length > 0 ? (
                    <>
                        <div className="anime-grid">
                            {animes.map((anime) => (
                                <AnimeCard key={anime.id} anime={anime} />
                            ))}
                        </div>

                        <Pagination
                            currentPage={pagination.current}
                            totalPages={pagination.total}
                            onPageChange={handlePageChange}
                        />
                    </>
                ) : (
                    <div className="no-results">
                        <p>No anime found in this genre.</p>
                        <Link to="/genres" className="btn btn-secondary">
                            Browse Other Genres
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Genre;
