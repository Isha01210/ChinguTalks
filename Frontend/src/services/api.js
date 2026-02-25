import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

// Auth
export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser = (data) => API.post('/auth/login', data);

// Movies
export const getTrendingMovies = () => API.get('/movies/trending');
export const searchMovies = (q) => API.get(`/movies/search?q=${q}`);
export const getMoviesByGenre = (genre) => API.get(`/movies/genre/${genre}`);
export const getMovieById = (id) => API.get(`/movies/${id}`);

// Books
export const getTrendingBooks = () => API.get('/books/trending');
export const searchBooks = (q) => API.get(`/books/search?q=${q}`);
export const getBooksByGenre = (genre) => API.get(`/books/genre/${genre}`);
export const getBookById = (id) => API.get(`/books/${id}`);

// Recommendations
export const getMovieRecommendations = () => API.get('/recommendations/movies');
export const getBookRecommendations = () => API.get('/recommendations/books');

// Interactions
export const logInteraction = (data) => API.post('/interactions', data);
export const getHistory = () => API.get('/interactions/history');

// User
export const getUserProfile = () => API.get('/user/profile');
export const updateUserProfile = (data) => API.put('/user/profile', data);
export const getUserAnalytics = () => API.get('/user/analytics');