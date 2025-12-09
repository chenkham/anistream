import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import animeAPI from '../api/anime';
import Loading from '../components/Loading';
import './Schedule.css';

function Schedule() {
    const [schedule, setSchedule] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeDate, setActiveDate] = useState(null);
    const [dates, setDates] = useState([]);

    useEffect(() => {
        const fetchSchedule = async () => {
            try {
                setLoading(true);
                const response = await animeAPI.getSchedules();

                if (response.success && response.data) {
                    // API returns nested data.data with dates as keys
                    const scheduleData = response.data.data || response.data;
                    setSchedule(scheduleData);

                    // Get all date keys and sort them
                    const dateKeys = Object.keys(scheduleData).filter(key =>
                        key.match(/^\d{4}-\d{2}-\d{2}$/)
                    ).sort();
                    setDates(dateKeys);

                    // Set today's date as active, or first available date
                    const today = new Date().toISOString().split('T')[0];
                    if (dateKeys.includes(today)) {
                        setActiveDate(today);
                    } else if (dateKeys.length > 0) {
                        setActiveDate(dateKeys[0]);
                    }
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

    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        const today = new Date().toISOString().split('T')[0];
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        const monthDay = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

        return { dayName, monthDay, isToday: dateStr === today };
    };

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

    const currentSchedule = activeDate && schedule ? schedule[activeDate] || [] : [];

    return (
        <div className="schedule-page">
            <div className="container">
                <div className="schedule-header">
                    <h1 className="gradient-text">📅 Anime Schedule</h1>
                    <p>See what's airing this week</p>
                </div>

                <div className="day-tabs">
                    {dates.map((dateStr) => {
                        const { dayName, monthDay, isToday } = formatDate(dateStr);
                        return (
                            <button
                                key={dateStr}
                                className={`day-tab ${activeDate === dateStr ? 'active' : ''} ${isToday ? 'today' : ''}`}
                                onClick={() => setActiveDate(dateStr)}
                            >
                                <span className="day-name">{dayName}</span>
                                <span className="day-date">{monthDay}</span>
                                {isToday && <span className="today-badge">Today</span>}
                            </button>
                        );
                    })}
                </div>

                <div className="schedule-list">
                    {currentSchedule && currentSchedule.length > 0 ? (
                        currentSchedule.map((anime, index) => (
                            <Link
                                key={anime.id || index}
                                to={`/anime/${anime.id}`}
                                className="schedule-item"
                            >
                                <div className="schedule-time">
                                    <span>{anime.time || 'TBA'}</span>
                                </div>
                                <div className="schedule-info">
                                    <h3>{anime.title || anime.name}</h3>
                                    <div className="schedule-meta">
                                        {anime.episode && (
                                            <span className="episode-info">
                                                Episode {anime.episode}
                                            </span>
                                        )}
                                        {anime.alternativeTitle && (
                                            <span className="alt-title">{anime.alternativeTitle}</span>
                                        )}
                                    </div>
                                </div>
                            </Link>
                        ))
                    ) : (
                        <div className="no-schedule">
                            <p>No anime scheduled for this day</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Schedule;
