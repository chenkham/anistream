import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import animeAPI from '../api/anime';
import './Navbar.css';

const genres = [
    'action', 'adventure', 'comedy', 'drama', 'fantasy', 'horror',
    'isekai', 'mystery', 'romance', 'sci-fi', 'slice of life',
    'sports', 'supernatural', 'thriller'
];

const categories = [
    { name: 'Top Airing', path: '/browse/top-airing' },
    { name: 'Most Popular', path: '/browse/most-popular' },
    { name: 'Most Favorite', path: '/browse/most-favorite' },
    { name: 'Completed', path: '/browse/completed' },
    { name: 'Recently Updated', path: '/browse/recently-updated' },
    { name: 'Movies', path: '/browse/movie' },
    { name: 'TV Series', path: '/browse/tv' },
    { name: 'OVA', path: '/browse/ova' },
    { name: 'Subbed', path: '/browse/subbed-anime' },
    { name: 'Dubbed', path: '/browse/dubbed-anime' },
];

function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const [isRandomLoading, setIsRandomLoading] = useState(false);
    const searchRef = useRef(null);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
        setShowSuggestions(false);
    }, [location]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowSuggestions(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        const fetchSuggestions = async () => {
            if (searchQuery.length < 2) {
                setSuggestions([]);
                return;
            }

            try {
                const response = await animeAPI.getSuggestions(searchQuery);
                if (response.success && response.data?.suggestions) {
                    setSuggestions(response.data.suggestions.slice(0, 8));
                }
            } catch (error) {
                console.error('Error fetching suggestions:', error);
            }
        };

        const debounce = setTimeout(fetchSuggestions, 300);
        return () => clearTimeout(debounce);
    }, [searchQuery]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
            setSearchQuery('');
            setShowSuggestions(false);
        }
    };

    const handleSuggestionClick = (anime) => {
        navigate(`/anime/${anime.id}`);
        setSearchQuery('');
        setShowSuggestions(false);
    };

    const handleRandomClick = async () => {
        if (isRandomLoading) return;
        setIsRandomLoading(true);
        try {
            const response = await animeAPI.getRandom();
            if (response.success && response.data?.id) {
                navigate(`/anime/${response.data.id}`);
            }
        } catch (error) {
            console.error('Error fetching random anime:', error);
        } finally {
            setIsRandomLoading(false);
        }
    };

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    <span className="logo-icon">▶</span>
                    <span className="logo-text">Ani<span className="gradient-text">Stream</span></span>
                </Link>

                <div className={`navbar-menu ${isMobileMenuOpen ? 'open' : ''}`}>
                    <Link to="/" className="nav-link">Home</Link>

                    <div className="nav-dropdown">
                        <button className="nav-link dropdown-trigger">
                            Browse
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </button>
                        <div className="dropdown-menu">
                            <div className="dropdown-section">
                                <h4>Categories</h4>
                                {categories.map((cat) => (
                                    <Link key={cat.path} to={cat.path} className="dropdown-item">
                                        {cat.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="nav-dropdown">
                        <button className="nav-link dropdown-trigger">
                            Genres
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </button>
                        <div className="dropdown-menu genres-dropdown">
                            <div className="genres-grid">
                                {genres.map((genre) => (
                                    <Link
                                        key={genre}
                                        to={`/genre/${genre}`}
                                        className="dropdown-item genre-item"
                                    >
                                        {genre}
                                    </Link>
                                ))}
                            </div>
                            <Link to="/genres" className="view-all-genres">
                                View All Genres →
                            </Link>
                        </div>
                    </div>

                    <Link to="/schedule" className="nav-link">Schedule</Link>
                    <Link to="/az-list" className="nav-link">A-Z List</Link>

                    {/* Random Button */}
                    <button
                        className="nav-link random-btn"
                        onClick={handleRandomClick}
                        disabled={isRandomLoading}
                    >
                        🎲 {isRandomLoading ? '...' : 'Random'}
                    </button>
                </div>

                <div className="navbar-search" ref={searchRef}>
                    <form onSubmit={handleSearch} className={`search-form ${isSearchFocused ? 'focused' : ''}`}>
                        <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search anime..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onFocus={() => {
                                setIsSearchFocused(true);
                                setShowSuggestions(true);
                            }}
                            onBlur={() => setIsSearchFocused(false)}
                        />
                    </form>

                    {showSuggestions && suggestions.length > 0 && (
                        <div className="search-suggestions">
                            {suggestions.map((anime) => (
                                <div
                                    key={anime.id}
                                    className="suggestion-item"
                                    onClick={() => handleSuggestionClick(anime)}
                                >
                                    <img src={anime.poster} alt={anime.title} />
                                    <div className="suggestion-info">
                                        <h4>{anime.title}</h4>
                                        <span>{anime.type} • {anime.releaseDate || 'N/A'}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <button
                    className={`mobile-menu-btn ${isMobileMenuOpen ? 'open' : ''}`}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    );
}

export default Navbar;
