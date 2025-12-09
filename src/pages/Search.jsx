import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import animeAPI from '../api/anime';
import AnimeCard from '../components/AnimeCard';
import Pagination from '../components/Pagination';
import Loading from '../components/Loading';
import './Search.css';

function Search() {
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    const currentPage = parseInt(searchParams.get('page')) || 1;

    const [results, setResults] = useState([]);
    const [pagination, setPagination] = useState({ current: 1, total: 1 });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchInput, setSearchInput] = useState(query);

    useEffect(() => {
        if (!query) {
            setResults([]);
            return;
        }

        const searchAnime = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await animeAPI.search(query, currentPage);

                if (response.success) {
                    setResults(response.data.animes || response.data || []);
                    setPagination({
                        current: response.data.currentPage || currentPage,
                        total: response.data.totalPages || 1
                    });
                } else {
                    setError('Failed to search');
                }
            } catch (err) {
                setError(err.message || 'Failed to search');
            } finally {
                setLoading(false);
            }
        };

        searchAnime();
    }, [query, currentPage]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchInput.trim()) {
            setSearchParams({ q: searchInput.trim(), page: '1' });
        }
    };

    const handlePageChange = (page) => {
        setSearchParams({ q: query, page: page.toString() });
        window.scrollTo(0, 0);
    };

    return (
        <div className="search-page">
            <div className="container">
                <div className="search-header">
                    <h1>Search Anime</h1>

                    <form onSubmit={handleSearch} className="search-form-large">
                        <input
                            type="text"
                            placeholder="Search for anime..."
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                        />
                        <button type="submit" className="btn btn-primary">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            Search
                        </button>
                    </form>
                </div>

                {query && (
                    <div className="search-results-header">
                        <p>
                            Search results for: <strong>"{query}"</strong>
                        </p>
                    </div>
                )}

                {loading ? (
                    <Loading />
                ) : error ? (
                    <div className="error-message">
                        <p>{error}</p>
                    </div>
                ) : results.length > 0 ? (
                    <>
                        <div className="search-grid">
                            {results.map((anime) => (
                                <AnimeCard key={anime.id} anime={anime} />
                            ))}
                        </div>

                        <Pagination
                            currentPage={pagination.current}
                            totalPages={pagination.total}
                            onPageChange={handlePageChange}
                        />
                    </>
                ) : query ? (
                    <div className="no-results">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <h3>No results found</h3>
                        <p>We couldn't find any anime matching "{query}"</p>
                        <p>Try different keywords or check for typos</p>
                    </div>
                ) : (
                    <div className="search-placeholder">
                        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <h3>Search for your favorite anime</h3>
                        <p>Enter a title, character name, or keyword to get started</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Search;
