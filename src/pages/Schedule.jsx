import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import animeAPI from '../api/anime';
import Loading from '../components/Loading';
import './Schedule.css';

const days = [
    'saturday', 'sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday'
];

function Schedule() {
    const [schedule, setSchedule] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeDay, setActiveDay] = useState(getCurrentDay());

    function getCurrentDay() {
        const dayIndex = new Date().getDay();
        // Convert Sunday=0 to our Saturday-first format
        return days[(dayIndex + 6) % 7];
    }

    useEffect(() => {
        const fetchSchedule = async () => {
            try {
                setLoading(true);
                const response = await animeAPI.getSchedule();

                if (response.success) {
                    setSchedule(response.data);
                } else {
                    setError('Failed to load schedule');
                }
            } catch (err) {
                setError(err.message || 'Failed to load schedule');
            } finally {
                setLoading(false);
            }
        };

        fetchSchedule();
    }, []);

    if (loading) {
        return (
            <div className="schedule-page">
                <div className="container">
                    <Loading />
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="schedule-page">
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

    const currentDaySchedule = schedule?.scheduledAnimes?.filter(
        (anime) => anime.time?.toLowerCase().includes(activeDay) ||
            schedule[activeDay] || []
    ) || schedule?.[activeDay] || [];

    return (
        <div className="schedule-page">
            <div className="container">
                <div className="schedule-header">
                    <h1 className="gradient-text">Anime Schedule</h1>
                    <p>See what's airing this week</p>
                </div>

                <div className="day-tabs">
                    {days.map((day) => (
                        <button
                            key={day}
                            className={`day-tab ${activeDay === day ? 'active' : ''} ${day === getCurrentDay() ? 'today' : ''}`}
                            onClick={() => setActiveDay(day)}
                        >
                            <span className="day-name">{day}</span>
                            {day === getCurrentDay() && <span className="today-badge">Today</span>}
                        </button>
                    ))}
                </div>

                <div className="schedule-list">
                    {currentDaySchedule && currentDaySchedule.length > 0 ? (
                        currentDaySchedule.map((anime) => (
                            <Link
                                key={anime.id}
                                to={`/anime/${anime.id}`}
                                className="schedule-item"
                            >
                                <div className="schedule-time">
                                    <span>{anime.time || 'TBA'}</span>
                                </div>
                                <img src={anime.poster} alt={anime.name || anime.title} />
                                <div className="schedule-info">
                                    <h3>{anime.name || anime.title}</h3>
                                    <div className="schedule-meta">
                                        {anime.episodes && (
                                            <span className="episode-info">
                                                Episode {anime.episodes.sub || anime.episodes.eps || '?'}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </Link>
                        ))
                    ) : (
                        <div className="no-schedule">
                            <p>No anime scheduled for {activeDay}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Schedule;
