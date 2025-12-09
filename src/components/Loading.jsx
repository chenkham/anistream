import './Loading.css';

function Loading({ size = 'medium', fullScreen = false }) {
    if (fullScreen) {
        return (
            <div className="loading-fullscreen">
                <div className="loading-content">
                    <div className={`loading-spinner ${size}`} />
                    <p>Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="loading">
            <div className={`loading-spinner ${size}`} />
        </div>
    );
}

export default Loading;
