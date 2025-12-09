const API_BASE = 'https://hianime-api.ailonseng.workers.dev/api/v1';

async function fetchAPI(endpoint) {
    const response = await fetch(`${API_BASE}${endpoint}`);
    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }
    return response.json();
}

export const animeAPI = {
    // Homepage content
    getHome: () => fetchAPI('/home'),

    // Anime details
    getAnimeDetail: (id) => fetchAPI(`/anime/${id}`),

    // Episodes
    getEpisodes: (id) => fetchAPI(`/episodes/${id}`),

    // Streaming servers
    getServers: (episodeId) => fetchAPI(`/servers?id=${episodeId}`),

    // Get stream URL
    getStream: (episodeId, type = 'sub', server = 'hd-2') =>
        fetchAPI(`/stream?id=${episodeId}&type=${type}&server=${server}`),

    // Embedded player URL
    getEmbedUrl: (episodeId, type = 'sub', server = 'hd-2') =>
        `${API_BASE}/embed?id=${episodeId}&type=${type}&server=${server}`,

    // Search
    search: (keyword, page = 1) =>
        fetchAPI(`/search?keyword=${encodeURIComponent(keyword)}&page=${page}`),

    // Search suggestions
    getSuggestions: (keyword) =>
        fetchAPI(`/suggestion?keyword=${encodeURIComponent(keyword)}`),

    // Category lists
    getTopAiring: (page = 1) => fetchAPI(`/animes/top-airing?page=${page}`),
    getMostPopular: (page = 1) => fetchAPI(`/animes/most-popular?page=${page}`),
    getMostFavorite: (page = 1) => fetchAPI(`/animes/most-favorite?page=${page}`),
    getCompleted: (page = 1) => fetchAPI(`/animes/completed?page=${page}`),
    getRecentlyAdded: (page = 1) => fetchAPI(`/animes/recently-added?page=${page}`),
    getRecentlyUpdated: (page = 1) => fetchAPI(`/animes/recently-updated?page=${page}`),
    getTopUpcoming: (page = 1) => fetchAPI(`/animes/top-upcoming?page=${page}`),
    getSubbed: (page = 1) => fetchAPI(`/animes/subbed-anime?page=${page}`),
    getDubbed: (page = 1) => fetchAPI(`/animes/dubbed-anime?page=${page}`),
    getMovies: (page = 1) => fetchAPI(`/animes/movie?page=${page}`),
    getTV: (page = 1) => fetchAPI(`/animes/tv?page=${page}`),
    getOVA: (page = 1) => fetchAPI(`/animes/ova?page=${page}`),
    getONA: (page = 1) => fetchAPI(`/animes/ona?page=${page}`),
    getSpecial: (page = 1) => fetchAPI(`/animes/special?page=${page}`),

    // Genre
    getGenreAnime: (genre, page = 1) =>
        fetchAPI(`/animes/genre/${encodeURIComponent(genre)}?page=${page}`),

    // All genres
    getGenres: () => fetchAPI('/genres'),

    // A-Z List
    getAZList: (letter, page = 1) =>
        fetchAPI(`/animes/az-list/${letter}?page=${page}`),

    // Schedule
    getSchedule: () => fetchAPI('/schedules'),

    // Characters
    getCharacters: (id, page = 1) => fetchAPI(`/characters/${id}?page=${page}`),

    // Random anime
    getRandom: () => fetchAPI('/random'),

    // Filter
    filter: (params) => {
        const queryParams = new URLSearchParams(params);
        return fetchAPI(`/filter?${queryParams.toString()}`);
    },

    // Producer
    getProducerAnime: (producer, page = 1) =>
        fetchAPI(`/animes/producer/${encodeURIComponent(producer)}?page=${page}`),
};

export default animeAPI;
