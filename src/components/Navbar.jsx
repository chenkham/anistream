import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import animeAPI, { ALL_GENRES } from '../api/anime';
import './Navbar.css';

const categories = [
    { name: 'Top Airing', path: '/browse/top-airing' },
    { name: 'Most Popular', path: '/browse/most-popular' },
    { name: 'Most Favorite', path: '/browse/most-favorite' },
    { name: 'Completed', path: '/browse/completed' },
    { name: 'Recently Updated', path: '/browse/recently-updated' },
    { name: 'Recently Added', path: '/browse/recently-added' },
    { name: 'Top Upcoming', path: '/browse/top-upcoming' },
    { name: 'Movies', path: '/browse/movie' },
    { name: 'TV Series', path: '/browse/tv' },
    { name: 'OVA', path: '/browse/ova' },
    { name: 'ONA', path: '/browse/ona' },
    { name: 'Specials', path: '/browse/special' },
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

    // Mobile dropdown states
    const [browseOpen, setBrowseOpen] = useState(false);
    const [genresOpen, setGenresOpen] = useState(false);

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
        setBrowseOpen(false);
        setGenresOpen(false);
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

    const toggleBrowse = (e) => {
        e.preventDefault();
        setBrowseOpen(!browseOpen);
        setGenresOpen(false);
    };

    const toggleGenres = (e) => {
        e.preventDefault();
        setGenresOpen(!genresOpen);
        setBrowseOpen(false);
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

                    {/* Browse Dropdown */}
                    <div className={`nav-dropdown ${browseOpen ? 'mobile-open' : ''}`}>
                        <button className="nav-link dropdown-trigger" onClick={toggleBrowse}>
                            Browse
                            <svg className={`dropdown-arrow ${browseOpen ? 'rotated' : ''}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </button>
                        <div className={`dropdown-menu ${browseOpen ? 'mobile-show' : ''}`}>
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

                    {/* Genres Dropdown */}
                    <div className={`nav-dropdown ${genresOpen ? 'mobile-open' : ''}`}>
                        <button className="nav-link dropdown-trigger" onClick={toggleGenres}>
                            Genres
                            <svg className={`dropdown-arrow ${genresOpen ? 'rotated' : ''}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </button>
                        <div className={`dropdown-menu genres-dropdown ${genresOpen ? 'mobile-show' : ''}`}>
                            <div className="genres-grid">
                                {ALL_GENRES.map((genre) => (
                                    <Link
                                        key={genre}
                                        to={`/genre/${genre}`}
                                        className="dropdown-item genre-item"
                                    >
                                        {genre.replace(/-/g, ' ')}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    <Link to="/filter" className="nav-link">Filter</Link>
                    <Link to="/schedule" className="nav-link">Schedule</Link>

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
