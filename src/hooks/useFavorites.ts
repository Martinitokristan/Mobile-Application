import {useState, useEffect, useCallback} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Movie} from '../types/movie';

const FAVORITES_KEY = '@MovieApp:favorites';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = useCallback(async () => {
    try {
      const stored = await AsyncStorage.getItem(FAVORITES_KEY);
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  const toggleFavorite = useCallback(
    async (movie: Movie) => {
      try {
        const exists = favorites.find(f => f.id === movie.id);
        let updated: Movie[];
        if (exists) {
          updated = favorites.filter(f => f.id !== movie.id);
        } else {
          updated = [...favorites, movie];
        }
        setFavorites(updated);
        await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
      } catch (error) {
        console.error('Error toggling favorite:', error);
      }
    },
    [favorites],
  );

  const isFavorite = useCallback(
    (movieId: number): boolean => {
      return favorites.some(f => f.id === movieId);
    },
    [favorites],
  );

  return {favorites, loading, toggleFavorite, isFavorite, refresh: loadFavorites};
};
