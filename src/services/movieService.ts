import {TMDB_API_KEY, TMDB_BASE_URL} from '../constants/config';
import {Movie, MovieDetail, MovieResponse, Cast} from '../types/movie';

const fetchApi = async <T>(endpoint: string, params: Record<string, any> = {}): Promise<T> => {
  const queryParams = new URLSearchParams({
    api_key: TMDB_API_KEY,
    ...Object.fromEntries(
      Object.entries(params).map(([k, v]) => [k, String(v)]),
    ),
  }).toString();

  const url = `${TMDB_BASE_URL}${endpoint}?${queryParams}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export const movieService = {
  getTrending: async (page = 1): Promise<MovieResponse> => {
    return fetchApi<MovieResponse>('/trending/movie/week', {page});
  },

  getPopular: async (page = 1): Promise<MovieResponse> => {
    return fetchApi<MovieResponse>('/movie/popular', {page});
  },

  getTopRated: async (page = 1): Promise<MovieResponse> => {
    return fetchApi<MovieResponse>('/movie/top_rated', {page});
  },

  getNowPlaying: async (page = 1): Promise<MovieResponse> => {
    return fetchApi<MovieResponse>('/movie/now_playing', {page});
  },

  getUpcoming: async (page = 1): Promise<MovieResponse> => {
    return fetchApi<MovieResponse>('/movie/upcoming', {page});
  },

  getMovieDetails: async (movieId: number): Promise<MovieDetail> => {
    return fetchApi<MovieDetail>(`/movie/${movieId}`);
  },

  getMovieCast: async (movieId: number): Promise<Cast[]> => {
    const data = await fetchApi<{cast: Cast[]}>(`/movie/${movieId}/credits`);
    return data.cast.slice(0, 20);
  },

  getSimilarMovies: async (movieId: number): Promise<Movie[]> => {
    const data = await fetchApi<MovieResponse>(`/movie/${movieId}/similar`);
    return data.results.slice(0, 10);
  },

  searchMovies: async (query: string, page = 1): Promise<MovieResponse> => {
    return fetchApi<MovieResponse>('/search/movie', {query, page});
  },

  getMoviesByGenre: async (
    genreId: number,
    page = 1,
  ): Promise<MovieResponse> => {
    return fetchApi<MovieResponse>('/discover/movie', {
      with_genres: genreId,
      page,
      sort_by: 'popularity.desc',
    });
  },

  getMovieTrailer: async (movieId: number): Promise<string | null> => {
    console.log('Fetching trailer for movie:', movieId);
    const data = await fetchApi<{ results: any[] }>(`/movie/${movieId}/videos`);
    console.log('Videos API response:', data.results);
    const trailer = data.results.find(
      (v) => v.site === 'YouTube' && v.type === 'Trailer'
    );
    const trailerKey = trailer ? trailer.key : null;
    console.log('Trailer key found:', trailerKey);
    return trailerKey;
  },
};

export const getImageUrl = (
  path: string | null,
  size: string = 'w500',
): string => {
  if (!path) {
    return 'https://via.placeholder.com/500x750?text=No+Image';
  }
  return `https://image.tmdb.org/t/p/${size}${path}`;
};
