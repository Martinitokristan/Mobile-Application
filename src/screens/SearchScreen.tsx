import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {movieService} from '../services/movieService';
import {Movie} from '../types/movie';
import {COLORS, GENRE_MAP} from '../constants/config';
import MovieCard from '../components/MovieCard';
import LoadingSpinner from '../components/LoadingSpinner';
import {useFavorites} from '../hooks/useFavorites';

const {width} = Dimensions.get('window');

const SearchScreen = ({navigation}: any) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const {isFavorite, toggleFavorite} = useFavorites();

  const handleSearch = useCallback(async () => {
    if (!query.trim()) {return;}
    setLoading(true);
    setSearched(true);
    try {
      const data = await movieService.searchMovies(query.trim());
      setResults(data.results);
    } catch (err) {
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  }, [query]);

  const navigateToDetail = (movie: Movie) => {
    navigation.navigate('MovieDetail', {movieId: movie.id, title: movie.title});
  };

  const genres = Object.entries(GENRE_MAP).map(([id, name]) => ({
    id: Number(id),
    name,
  }));

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Icon name="search" size={20} color={COLORS.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search movies..."
            placeholderTextColor={COLORS.textMuted}
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
            autoCorrect={false}
          />
          {query.length > 0 && (
            <TouchableOpacity
              onPress={() => {
                setQuery('');
                setResults([]);
                setSearched(false);
              }}>
              <Icon name="close-circle" size={20} color={COLORS.textMuted} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {loading ? (
        <LoadingSpinner message="Searching..." />
      ) : searched && results.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Icon name="film-outline" size={64} color={COLORS.textMuted} />
          <Text style={styles.emptyText}>No movies found</Text>
          <Text style={styles.emptySubtext}>
            Try searching with different keywords
          </Text>
        </View>
      ) : !searched ? (
        <View style={styles.genreContainer}>
          <Text style={styles.genreTitle}>Browse by Genre</Text>
          <View style={styles.genreGrid}>
            {genres.map(genre => (
              <TouchableOpacity
                key={genre.id}
                style={styles.genreChip}
                onPress={async () => {
                  setSearched(true);
                  setLoading(true);
                  try {
                    const data = await movieService.getMoviesByGenre(genre.id);
                    setResults(data.results);
                    setQuery(genre.name);
                  } catch (err) {
                    console.error(err);
                  } finally {
                    setLoading(false);
                  }
                }}>
                <Text style={styles.genreChipText}>{genre.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={item => item.id.toString()}
          numColumns={2}
          contentContainerStyle={styles.resultsList}
          columnWrapperStyle={styles.row}
          renderItem={({item}) => (
            <MovieCard
              movie={item}
              onPress={navigateToDetail}
              isFavorite={isFavorite(item.id)}
              onToggleFavorite={toggleFavorite}
            />
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: 16,
    marginLeft: 10,
  },
  resultsList: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  row: {
    justifyContent: 'space-between',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 80,
  },
  emptyText: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
  },
  emptySubtext: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginTop: 4,
  },
  genreContainer: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  genreTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  genreGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  genreChip: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  genreChipText: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '500',
  },
});

export default SearchScreen;
