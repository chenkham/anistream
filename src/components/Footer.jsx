import { Link, useNavigate } from 'react-router-dom';
import animeAPI from '../api/anime';
import './Footer.css';

const genres = [
    'action', 'adventure', 'comedy', 'drama', 'fantasy',
    'isekai', 'romance', 'sci-fi', 'slice of life', 'supernatural'
];

function Footer() {
    const navigate = useNavigate();

    const handleRandomClick = async (e) => {
        e.preventDefault();
        try {
            const response = await animeAPI.getRandom();
            if (response.success && response.data?.id) {
                navigate(`/anime/${response.data.id}`);
            }
        } catch (error) {
            console.error('Error fetching random anime:', error);
        }
    };

    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-main">
                    <div className="footer-brand">
                        <Link to="/" className="footer-logo">
                            <span className="logo-icon">▶</span>
                            <span className="logo-text">Ani<span className="gradient-text">Stream</span></span>
                        </Link>
                        <p className="footer-description">
                            Your ultimate destination for streaming anime. Watch thousands of anime episodes
                            in HD quality with both subbed and dubbed options.
                        </p>
                    </div>

                    <div className="footer-links">
                        <div className="footer-column">
                            <h4>Browse</h4>
                            <Link to="/browse/top-airing">Top Airing</Link>
                            <Link to="/browse/most-popular">Most Popular</Link>
                            <Link to="/browse/movie">Movies</Link>
                            <Link to="/browse/tv">TV Series</Link>
                            <Link to="/browse/recently-updated">Recently Updated</Link>
                        </div>

                        <div className="footer-column">
                            <h4>Genres</h4>
                            {genres.slice(0, 5).map((genre) => (
                                <Link key={genre} to={`/genre/${genre}`} className="capitalize">
                                    {genre}
                                </Link>
                            ))}
                        </div>

                        <div className="footer-column">
                            <h4>More Genres</h4>
                            {genres.slice(5).map((genre) => (
                                <Link key={genre} to={`/genre/${genre}`} className="capitalize">
                                    {genre}
                                </Link>
                            ))}
                        </div>

                        <div className="footer-column">
                            <h4>Explore</h4>
                            <Link to="/az-list">A-Z List</Link>
                            <Link to="/schedule">Schedule</Link>
                            <a href="#" onClick={handleRandomClick} className="random-link">
                                🎲 Random Anime
                            </a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} AniStream. All rights reserved.</p>
                    <p className="disclaimer">
                        AniStream does not store any files on its server. All contents are provided by non-affiliated third parties.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
