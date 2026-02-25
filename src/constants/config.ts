
export const TMDB_API_KEY = '9722444166d1346a9c367190bef23583';
export const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
export const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';


export const IMAGE_SIZES = {
  poster: {
    small: 'w185',
    medium: 'w342',
    large: 'w500',
    original: 'original',
  },
  backdrop: {
    small: 'w300',
    medium: 'w780',
    large: 'w1280',
    original: 'original',
  },
  profile: {
    small: 'w45',
    medium: 'w185',
    large: 'h632',
    original: 'original',
  },
};

// App Colors
export const COLORS = {
  primary: '#032541',
  secondary: '#01b4e4',
  accent: '#90cea1',
  background: '#0d1117',
  surface: '#161b22',
  card: '#1c2128',
  text: '#FFFFFF',
  textSecondary: '#8b949e',
  textMuted: '#6e7681',
  star: '#f5c518',
  error: '#f85149',
  success: '#3fb950',
  border: '#30363d',
};

// Genre map for quick lookup
export const GENRE_MAP: Record<number, string> = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Sci-Fi',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western',
};
