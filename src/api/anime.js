const API_BASE_URL = 'https://hianime-api.ailonseng.workers.dev/api/v1';

// All available genres from the API
export const ALL_GENRES = [
    'action', 'adventure', 'cars', 'comedy', 'dementia', 'demons', 'drama',
    'ecchi', 'fantasy', 'game', 'harem', 'historical', 'horror', 'isekai',
    'josei', 'kids', 'magic', 'martial-arts', 'mecha', 'military', 'music',
    'mystery', 'parody', 'police', 'psychological', 'romance', 'samurai',
    'school', 'sci-fi', 'seinen', 'shoujo', 'shoujo-ai', 'shounen',
    'shounen-ai', 'slice-of-life', 'space', 'sports', 'super-power',
    'supernatural', 'thriller', 'vampire'
];

// Filter options
export const FILTER_OPTIONS = {
    types: ['all', 'movie', 'tv', 'ova', 'ona', 'special', 'music'],
    statuses: ['all', 'finished_airing', 'currently_airing', 'not_yet_aired'],
    ratings: ['all', 'g', 'pg', 'pg-13', 'r', 'r+', 'rx'],
    scores: ['all', 'appalling', 'horrible', 'very_bad', 'bad', 'average', 'fine', 'good', 'very_good', 'great', 'masterpiece'],
    seasons: ['all', 'spring', 'summer', 'fall', 'winter'],
    languages: ['all', 'sub', 'dub', 'sub_dub']
};

// API response handler
const handleResponse = async (response) => {
    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }
    return response.json();
};

// Fetch wrapper with error handling
const fetchAPI = async (endpoint, options = {}) => {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
        });
        return handleResponse(response);
    } catch (error) {
        console.error('API Error:', error);
        return { success: false, error: error.message };
    }
};

const animeAPI = {
    // ============ HOME ============
    getHome: () => fetchAPI('/home'),

    // ============ ANIME LISTS ============
    getTopAiring: (page = 1) => fetchAPI(`/animes/top-airing?page=${page}`),
    getMostPopular: (page = 1) => fetchAPI(`/animes/most-popular?page=${page}`),
    getMostFavorite: (page = 1) => fetchAPI(`/animes/most-favorite?page=${page}`),
    getCompleted: (page = 1) => fetchAPI(`/animes/completed?page=${page}`),
    getRecentlyAdded: (page = 1) => fetchAPI(`/animes/recently-added?page=${page}`),
    getRecentlyUpdated: (page = 1) => fetchAPI(`/animes/recently-updated?page=${page}`),
    getTopUpcoming: (page = 1) => fetchAPI(`/animes/top-upcoming?page=${page}`),

    // ============ TYPE LISTS ============
    getMovies: (page = 1) => fetchAPI(`/animes/movie?page=${page}`),
    getTVSeries: (page = 1) => fetchAPI(`/animes/tv?page=${page}`),
    getOVA: (page = 1) => fetchAPI(`/animes/ova?page=${page}`),
    getONA: (page = 1) => fetchAPI(`/animes/ona?page=${page}`),
    getSpecials: (page = 1) => fetchAPI(`/animes/special?page=${page}`),
    getEvents: (page = 1) => fetchAPI(`/animes/events?page=${page}`),

    // ============ LANGUAGE LISTS ============
    getSubbedAnime: (page = 1) => fetchAPI(`/animes/subbed-anime?page=${page}`),
    getDubbedAnime: (page = 1) => fetchAPI(`/animes/dubbed-anime?page=${page}`),

    // ============ GENRE ============
    getByGenre: (genre, page = 1) => fetchAPI(`/animes/genre/${encodeURIComponent(genre)}?page=${page}`),
    getAllGenres: () => fetchAPI('/genres'),

    // ============ A-Z LIST ============
    getAZList: (letter, page = 1) => fetchAPI(`/animes/az-list/${letter}?page=${page}`),

    // ============ PRODUCER ============
    getByProducer: (producer, page = 1) => fetchAPI(`/animes/producer/${encodeURIComponent(producer)}?page=${page}`),

    // ============ ANIME DETAIL ============
    getAnimeDetail: (id) => fetchAPI(`/anime/${id}`),
    getEpisodes: (id) => fetchAPI(`/episodes/${id}`),
    getCharacters: (id) => fetchAPI(`/characters/${id}`),
    getCharacterDetail: (id) => fetchAPI(`/character/${id}`),

    // ============ SEARCH ============
    search: (keyword, page = 1) => fetchAPI(`/search?keyword=${encodeURIComponent(keyword)}&page=${page}`),
    getSuggestions: (keyword) => fetchAPI(`/suggestion?keyword=${encodeURIComponent(keyword)}`),

    // ============ FILTER ============
    filter: (params = {}) => {
        const queryParams = new URLSearchParams();
        if (params.page) queryParams.append('page', params.page);
        if (params.genres) queryParams.append('genres', params.genres);
        if (params.type && params.type !== 'all') queryParams.append('type', params.type);
        if (params.status && params.status !== 'all') queryParams.append('status', params.status);
        if (params.rated && params.rated !== 'all') queryParams.append('rated', params.rated);
        if (params.score && params.score !== 'all') queryParams.append('score', params.score);
        if (params.season && params.season !== 'all') queryParams.append('season', params.season);
        if (params.language && params.language !== 'all') queryParams.append('language', params.language);
        if (params.start_date) queryParams.append('start_date', params.start_date);
        if (params.end_date) queryParams.append('end_date', params.end_date);
        if (params.sort) queryParams.append('sort', params.sort);
        return fetchAPI(`/filter?${queryParams.toString()}`);
    },
    getFilterOptions: () => fetchAPI('/filter/options'),

    // ============ STREAMING ============
    getServers: (episodeId) => fetchAPI(`/servers?id=${encodeURIComponent(episodeId)}`),
    getStream: (episodeId, type = 'sub', server = 'hd-2') =>
        fetchAPI(`/stream?id=${encodeURIComponent(episodeId)}&type=${type}&server=${server}`),

    // Embed URL helper (returns URL string, not API call)
    getEmbedUrl: (episodeId, type = 'sub', server = 'hd-2') =>
        `${API_BASE_URL}/embed?id=${encodeURIComponent(episodeId)}&type=${type}&server=${server}`,

    // ============ SCHEDULE ============
    getSchedules: () => fetchAPI('/schedules'),
    getNextEpisodeSchedule: (id) => fetchAPI(`/schedule/next/${id}`),

    // ============ RANDOM ============
    getRandom: () => fetchAPI('/random'),

    // ============ NEWS ============
    getNews: () => fetchAPI('/news'),

    // ============ WATCH2GETHER ============
    getWatch2gether: () => fetchAPI('/watch2gether'),

    // ============ CATEGORY HELPER ============
    getCategory: (category, page = 1) => {
        const categoryMap = {
            'top-airing': () => animeAPI.getTopAiring(page),
            'most-popular': () => animeAPI.getMostPopular(page),
            'most-favorite': () => animeAPI.getMostFavorite(page),
            'completed': () => animeAPI.getCompleted(page),
            'recently-added': () => animeAPI.getRecentlyAdded(page),
            'recently-updated': () => animeAPI.getRecentlyUpdated(page),
            'top-upcoming': () => animeAPI.getTopUpcoming(page),
            'movie': () => animeAPI.getMovies(page),
            'tv': () => animeAPI.getTVSeries(page),
            'ova': () => animeAPI.getOVA(page),
            'ona': () => animeAPI.getONA(page),
            'special': () => animeAPI.getSpecials(page),
            'events': () => animeAPI.getEvents(page),
            'subbed-anime': () => animeAPI.getSubbedAnime(page),
            'dubbed-anime': () => animeAPI.getDubbedAnime(page),
        };

        const fetcher = categoryMap[category];
        if (fetcher) {
            return fetcher();
        }
        return Promise.resolve({ success: false, error: 'Unknown category' });
    },
};

export default animeAPI;
