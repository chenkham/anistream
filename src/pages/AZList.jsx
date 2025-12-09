import { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import animeAPI from '../api/anime';
import AnimeCard from '../components/AnimeCard';
import Pagination from '../components/Pagination';
import Loading from '../components/Loading';
import './AZList.css';

const letters = [
    'all', '0-9', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l',
    'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z', 'other'
];

function AZList() {
    const { letter = 'all' } = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    const [animes, setAnimes] = useState([]);
    const [pagination, setPagination] = useState({ current: 1, total: 1 });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const currentPage = parseInt(searchParams.get('page')) || 1;

    useEffect(() => {
        const fetchAnimes = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await animeAPI.getAZList(letter, currentPage);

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
    }, [letter, currentPage]);

    const handlePageChange = (page) => {
        setSearchParams({ page: page.toString() });
    };

    return (
        <div className="azlist-page">
            <div className="container">
                <div className="azlist-header">
                    <h1 className="gradient-text">A-Z Anime List</h1>
                    <p>Browse anime alphabetically</p>
                </div>

                <div className="letter-nav">
                    {letters.map((l) => (
                        <a
                            key={l}
                            href={`/az-list/${l}`}
                            className={`letter-btn ${letter === l ? 'active' : ''}`}
                        >
                            {l.toUpperCase()}
                        </a>
                    ))}
                </div>

                <div className="current-letter">
                    Showing anime starting with: <strong>{letter.toUpperCase()}</strong>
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
                        <p>No anime found starting with "{letter.toUpperCase()}"</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AZList;
