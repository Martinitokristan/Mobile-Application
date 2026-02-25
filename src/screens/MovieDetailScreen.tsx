import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  FlatList,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {movieService, getImageUrl} from '../services/movieService';
import VideoPlayer from '../components/VideoPlayer';
import {MovieDetail, Cast, Movie} from '../types/movie';
import {COLORS} from '../constants/config';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorView from '../components/ErrorView';
import MovieCard from '../components/MovieCard';
import {useFavorites} from '../hooks/useFavorites';

const {width} = Dimensions.get('window');

const MovieDetailScreen = ({route, navigation}: any) => {
  const {movieId} = route.params;
  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [cast, setCast] = useState<Cast[]>([]);
  const [similar, setSimilar] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const [trailerKey, setTrailerKey] = useState<string | null>(null);
  const [trailerLoading, setTrailerLoading] = useState(false);
  const [trailerError, setTrailerError] = useState<string | null>(null);

  const handleCloseTrailer = () => {
    setShowTrailer(false);
    setTrailerKey(null);
    setTrailerError(null);
  };

  const handleWatchTrailer = async () => {
    console.log('Starting trailer load for movie:', movieId);
    setShowTrailer(false);
    setTrailerKey(null);
    setTrailerError(null);
    setTrailerLoading(true);
    try {
      const key = await movieService.getMovieTrailer(movieId);
      console.log('Trailer key received:', key);
      if (key) {
        setTrailerKey(key);
        setShowTrailer(true);
      } else {
        setTrailerError('Trailer not available for this movie');
      }
    } catch (err: any) {
      console.error('Trailer load error:', err);
      setTrailerError(err.message || 'Failed to load trailer');
    } finally {
      setTrailerLoading(false);
    }
  };
  const {isFavorite, toggleFavorite} = useFavorites();

  const fetchDetails = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [movieData, castData, similarData] = await Promise.all([
        movieService.getMovieDetails(movieId),
        movieService.getMovieCast(movieId),
        movieService.getSimilarMovies(movieId),
      ]);
      setMovie(movieData);
      setCast(castData);
      setSimilar(similarData);
    } catch (err: any) {
      setError(err.message || 'Failed to load movie details');
    } finally {
      setLoading(false);
    }
  }, [movieId]);

  useEffect(() => {
    fetchDetails();
  }, [fetchDetails]);

  const formatRuntime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const formatMoney = (amount: number) => {
    if (amount === 0) {return 'N/A';}
    return '$' + (amount / 1000000).toFixed(1) + 'M';
  };


  if (loading) {
    return <LoadingSpinner fullScreen message={showTrailer ? 'Loading trailer...' : 'Loading details...'} />;
  }

  if (error) {
    return <ErrorView message={error} onRetry={showTrailer ? handleWatchTrailer : fetchDetails} />;
  }

  if (!movie) {
    return <ErrorView message={'Movie not found'} onRetry={fetchDetails} />;
  }

  const movieForFav: Movie = {
    id: movie.id,
    title: movie.title,
    overview: movie.overview,
    poster_path: movie.poster_path,
    backdrop_path: movie.backdrop_path,
    vote_average: movie.vote_average,
    vote_count: movie.vote_count,
    release_date: movie.release_date,
    genre_ids: movie.genres.map(g => g.id),
    popularity: movie.popularity,
    original_language: movie.original_language,
  };

  return (
    <View style={styles.container}>
      {showTrailer && trailerKey && (
        <View style={styles.trailerOverlay}>
          <TouchableOpacity style={styles.closeTrailerButton} onPress={handleCloseTrailer}>
            <Icon name="close" size={28} color={COLORS.text} />
          </TouchableOpacity>
          <VideoPlayer videoKey={trailerKey} />
        </View>
      )}
      {trailerLoading && (
        <View style={styles.trailerOverlay}>
          <LoadingSpinner message="Loading trailer..." />
        </View>
      )}
      {trailerError && (
        <View style={styles.trailerOverlay}>
          <View style={styles.trailerErrorContainer}>
            <Text style={styles.trailerErrorText}>{trailerError}</Text>
            <TouchableOpacity style={styles.closeErrorButton} onPress={handleCloseTrailer}>
              <Text style={styles.closeErrorText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Backdrop */}
        <View style={styles.backdropContainer}>
          <Image
            source={{uri: getImageUrl(movie.backdrop_path, 'w1280')}}
            style={styles.backdrop}
            resizeMode="cover"
          />
          <View style={styles.backdropOverlay} />

          {/* Back button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={24} color={COLORS.text} />
          </TouchableOpacity>

          {/* Favorite button */}
          <TouchableOpacity
            style={styles.favButton}
            onPress={() => toggleFavorite(movieForFav)}>
            <Icon
              name={isFavorite(movie.id) ? 'heart' : 'heart-outline'}
              size={24}
              color={isFavorite(movie.id) ? COLORS.error : COLORS.text}
            />
          </TouchableOpacity>
        </View>

        {/* Movie Info */}
        <View style={styles.infoContainer}>
          <View style={styles.posterRow}>
            <Image
              source={{uri: getImageUrl(movie.poster_path, 'w342')}}
              style={styles.poster}
              resizeMode="cover"
            />
            <View style={styles.infoRight}>
              <Text style={styles.title}>{movie.title}</Text>
              {movie.tagline ? (
                <Text style={styles.tagline}>"{movie.tagline}"</Text>
              ) : null}

              <View style={styles.metaRow}>
                <View style={styles.ratingBadge}>
                  <Icon name="star" size={16} color={COLORS.star} />
                  <Text style={styles.ratingText}>
                    {movie.vote_average.toFixed(1)}
                  </Text>
                </View>
                <Text style={styles.metaText}>
                  {movie.vote_count.toLocaleString()} votes
                </Text>
              </View>

              <View style={styles.metaRow}>
                <Icon
                  name="calendar-outline"
                  size={16}
                  color={COLORS.textSecondary}
                />
                <Text style={styles.metaText}>
                  {new Date(movie.release_date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </Text>
              </View>

              {movie.runtime > 0 && (
                <View style={styles.metaRow}>
                  <Icon
                    name="time-outline"
                    size={16}
                    color={COLORS.textSecondary}
                  />
                  <Text style={styles.metaText}>
                    {formatRuntime(movie.runtime)}
                  </Text>
                </View>
              )}
            </View>
          </View>

          {/* Genres */}
          <View style={styles.genreRow}>
            {movie.genres.map(genre => (
              <View key={genre.id} style={styles.genreChip}>
                <Text style={styles.genreText}>{genre.name}</Text>
              </View>
            ))}
          </View>

          {/* Overview */}
          <Text style={styles.sectionTitle}>Overview</Text>
          <Text style={styles.overview}>{movie.overview}</Text>

          {/* Watch Trailer Button */}
          <TouchableOpacity style={styles.trailerButton} onPress={handleWatchTrailer}>
            <Icon name="play-circle" size={22} color={COLORS.primary} />
            <Text style={styles.trailerButtonText}>Watch Trailer</Text>
          </TouchableOpacity>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Budget</Text>
              <Text style={styles.statValue}>{formatMoney(movie.budget)}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Revenue</Text>
              <Text style={styles.statValue}>{formatMoney(movie.revenue)}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Status</Text>
              <Text style={styles.statValue}>{movie.status}</Text>
            </View>
          </View>

          {/* Cast */}
          {cast.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Cast</Text>
              <FlatList
                data={cast}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={item => item.id.toString()}
                renderItem={({item}) => (
                  <View style={styles.castCard}>
                    <Image
                      source={{uri: getImageUrl(item.profile_path, 'w185')}}
                      style={styles.castImage}
                      resizeMode="cover"
                    />
                    <Text style={styles.castName} numberOfLines={1}>
                      {item.name}
                    </Text>
                    <Text style={styles.castCharacter} numberOfLines={1}>
                      {item.character}
                    </Text>
                  </View>
                )}
              />
            </>
          )}

          {/* Similar Movies */}
          {similar.length > 0 && (
            <>
              <Text style={[styles.sectionTitle, {marginTop: 24}]}>
                Similar Movies
              </Text>
              <FlatList
                data={similar}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={item => item.id.toString()}
                renderItem={({item}) => (
                  <MovieCard
                    movie={item}
                    onPress={(m: Movie) =>
                      navigation.push('MovieDetail', {
                        movieId: m.id,
                        title: m.title,
                      })
                    }
                  />
                )}
              />
            </>
          )}

          <View style={styles.bottomPadding} />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  trailerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.95)',
    zIndex: 1000,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeTrailerButton: {
    position: 'absolute',
    top: 50,
    right: 16,
    zIndex: 1001,
    padding: 8,
  },
  trailerErrorContainer: {
    backgroundColor: COLORS.surface,
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 32,
  },
  trailerErrorText: {
    color: COLORS.error,
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 16,
  },
  closeErrorButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
  },
  closeErrorText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  trailerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#222',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 24,
    marginVertical: 16,
  },
  trailerButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  backdropContainer: {
    width: width,
    height: 280,
  },
  backdrop: {
    width: '100%',
    height: '100%',
  },
  backdropOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(13,17,23,0.5)',
  },
  backButton: {
    position: 'absolute',
    top: 44,
    left: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 20,
    padding: 8,
  },
  favButton: {
    position: 'absolute',
    top: 44,
    right: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 20,
    padding: 8,
  },
  infoContainer: {
    paddingHorizontal: 16,
    marginTop: -40,
  },
  posterRow: {
    flexDirection: 'row',
    gap: 16,
  },
  poster: {
    width: 130,
    height: 195,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
  },
  infoRight: {
    flex: 1,
    paddingTop: 44,
  },
  title: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: 'bold',
  },
  tagline: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontStyle: 'italic',
    marginTop: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 6,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    color: COLORS.star,
    fontWeight: 'bold',
    fontSize: 15,
  },
  metaText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  genreRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 20,
  },
  genreChip: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.secondary,
  },
  genreText: {
    color: COLORS.secondary,
    fontSize: 12,
    fontWeight: '600',
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 24,
    marginBottom: 12,
  },
  overview: {
    color: COLORS.textSecondary,
    fontSize: 15,
    lineHeight: 24,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginBottom: 4,
  },
  statValue: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: 'bold',
  },
  statDivider: {
    width: 1,
    backgroundColor: COLORS.border,
  },
  castCard: {
    width: 100,
    marginRight: 12,
  },
  castImage: {
    width: 100,
    height: 120,
    borderRadius: 10,
    backgroundColor: COLORS.surface,
  },
  castName: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 6,
  },
  castCharacter: {
    color: COLORS.textSecondary,
    fontSize: 11,
    marginTop: 2,
  },
  bottomPadding: {
    height: 40,
  },
});

export default MovieDetailScreen;
