import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import animeAPI, { ALL_GENRES, FILTER_OPTIONS } from '../api/anime';
import AnimeGrid from '../components/AnimeGrid';
import Pagination from '../components/Pagination';
import Loading from '../components/Loading';
import './Filter.css';

function Filter() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [anime, setAnime] = useState([]);
    const [loading, setLoading] = useState(false);
    const [pagination, setPagination] = useState({ currentPage: 1, hasNextPage: false, totalPages: 1 });

    // Filter states
    const [selectedGenres, setSelectedGenres] = useState([]);
    const [selectedType, setSelectedType] = useState('all');
    const [selectedStatus, setSelectedStatus] = useState('all');
    const [selectedRating, setSelectedRating] = useState('all');
    const [selectedScore, setSelectedScore] = useState('all');
    const [selectedSeason, setSelectedSeason] = useState('all');
    const [selectedLanguage, setSelectedLanguage] = useState('all');

    // Parse initial params
    useEffect(() => {
        const genres = searchParams.get('genres');
        if (genres) setSelectedGenres(genres.split(','));
        setSelectedType(searchParams.get('type') || 'all');
        setSelectedStatus(searchParams.get('status') || 'all');
        setSelectedRating(searchParams.get('rated') || 'all');
        setSelectedScore(searchParams.get('score') || 'all');
        setSelectedSeason(searchParams.get('season') || 'all');
        setSelectedLanguage(searchParams.get('language') || 'all');
    }, []);

    const fetchAnime = async (page = 1) => {
        setLoading(true);
        try {
            const params = {
                page,
                genres: selectedGenres.join(','),
                type: selectedType,
                status: selectedStatus,
                rated: selectedRating,
                score: selectedScore,
                season: selectedSeason,
                language: selectedLanguage,
            };

            const response = await animeAPI.filter(params);
            if (response.success && response.data) {
                setAnime(response.data.animes || []);
                setPagination({
                    currentPage: response.data.currentPage || page,
                    hasNextPage: response.data.hasNextPage || false,
                    totalPages: response.data.totalPages || 1
                });
            }
        } catch (error) {
            console.error('Filter error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleApplyFilters = () => {
        const params = new URLSearchParams();
        if (selectedGenres.length > 0) params.set('genres', selectedGenres.join(','));
        if (selectedType !== 'all') params.set('type', selectedType);
        if (selectedStatus !== 'all') params.set('status', selectedStatus);
        if (selectedRating !== 'all') params.set('rated', selectedRating);
        if (selectedScore !== 'all') params.set('score', selectedScore);
        if (selectedSeason !== 'all') params.set('season', selectedSeason);
        if (selectedLanguage !== 'all') params.set('language', selectedLanguage);
        setSearchParams(params);
        fetchAnime(1);
    };

    const handleClearFilters = () => {
        setSelectedGenres([]);
        setSelectedType('all');
        setSelectedStatus('all');
        setSelectedRating('all');
        setSelectedScore('all');
        setSelectedSeason('all');
        setSelectedLanguage('all');
        setSearchParams({});
        setAnime([]);
    };

    const toggleGenre = (genre) => {
        setSelectedGenres(prev =>
            prev.includes(genre)
                ? prev.filter(g => g !== genre)
                : [...prev, genre]
        );
    };

    const handlePageChange = (page) => {
        fetchAnime(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const formatLabel = (str) => {
        return str.replace(/_/g, ' ').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    };

    return (
        <div className="filter-page">
            <div className="container">
                <div className="filter-header">
                    <h1>🔍 Advanced Filter</h1>
                    <p>Find anime by genre, type, status, and more</p>
                </div>

                <div className="filter-container">
                    {/* Genres Section */}
                    <div className="filter-section">
                        <h3>Genres</h3>
                        <div className="genre-chips">
                            {ALL_GENRES.map(genre => (
                                <button
                                    key={genre}
                                    className={`chip ${selectedGenres.includes(genre) ? 'active' : ''}`}
                                    onClick={() => toggleGenre(genre)}
                                >
                                    {formatLabel(genre)}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Other Filters */}
                    <div className="filter-grid">
                        {/* Type */}
                        <div className="filter-group">
                            <label>Type</label>
                            <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
                                {FILTER_OPTIONS.types.map(type => (
                                    <option key={type} value={type}>{formatLabel(type)}</option>
                                ))}
                            </select>
                        </div>

                        {/* Status */}
                        <div className="filter-group">
                            <label>Status</label>
                            <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}>
                                {FILTER_OPTIONS.statuses.map(status => (
                                    <option key={status} value={status}>{formatLabel(status)}</option>
                                ))}
                            </select>
                        </div>

                        {/* Rating */}
                        <div className="filter-group">
                            <label>Rating</label>
                            <select value={selectedRating} onChange={(e) => setSelectedRating(e.target.value)}>
                                {FILTER_OPTIONS.ratings.map(rating => (
                                    <option key={rating} value={rating}>{rating.toUpperCase()}</option>
                                ))}
                            </select>
                        </div>

                        {/* Score */}
                        <div className="filter-group">
                            <label>Score</label>
                            <select value={selectedScore} onChange={(e) => setSelectedScore(e.target.value)}>
                                {FILTER_OPTIONS.scores.map(score => (
                                    <option key={score} value={score}>{formatLabel(score)}</option>
                                ))}
                            </select>
                        </div>

                        {/* Season */}
                        <div className="filter-group">
                            <label>Season</label>
                            <select value={selectedSeason} onChange={(e) => setSelectedSeason(e.target.value)}>
                                {FILTER_OPTIONS.seasons.map(season => (
                                    <option key={season} value={season}>{formatLabel(season)}</option>
                                ))}
                            </select>
                        </div>

                        {/* Language */}
                        <div className="filter-group">
                            <label>Language</label>
                            <select value={selectedLanguage} onChange={(e) => setSelectedLanguage(e.target.value)}>
                                {FILTER_OPTIONS.languages.map(lang => (
                                    <option key={lang} value={lang}>{formatLabel(lang)}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="filter-actions">
                        <button className="btn btn-secondary" onClick={handleClearFilters}>
                            Clear Filters
                        </button>
                        <button className="btn btn-primary" onClick={handleApplyFilters}>
                            Apply Filters
                        </button>
                    </div>
                </div>

                {/* Results */}
                {loading ? (
                    <Loading />
                ) : anime.length > 0 ? (
                    <>
                        <div className="results-header">
                            <h2>Results</h2>
                            <span className="results-count">{anime.length} anime found</span>
                        </div>
                        <AnimeGrid anime={anime} />
                        {pagination.totalPages > 1 && (
                            <Pagination
                                currentPage={pagination.currentPage}
                                totalPages={pagination.totalPages}
                                hasNextPage={pagination.hasNextPage}
                                onPageChange={handlePageChange}
                            />
                        )}
                    </>
                ) : (
                    <div className="no-results">
                        <p>Select filters and click "Apply Filters" to search</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Filter;
