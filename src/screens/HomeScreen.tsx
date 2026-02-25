import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  StyleSheet,
  RefreshControl,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {movieService, getImageUrl} from '../services/movieService';
import {Movie} from '../types/movie';
import {COLORS} from '../constants/config';
import MovieSection from '../components/MovieSection';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorView from '../components/ErrorView';
import {useFavorites} from '../hooks/useFavorites';

const {width, height} = Dimensions.get('window');

const HomeScreen = ({navigation}: any) => {
  const [trending, setTrending] = useState<Movie[]>([]);
  const [popular, setPopular] = useState<Movie[]>([]);
  const [topRated, setTopRated] = useState<Movie[]>([]);
  const [nowPlaying, setNowPlaying] = useState<Movie[]>([]);
  const [upcoming, setUpcoming] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const {isFavorite, toggleFavorite} = useFavorites();

  const fetchMovies = useCallback(async () => {
    try {
      setError(null);
      const [trendingRes, popularRes, topRatedRes, nowPlayingRes, upcomingRes] =
        await Promise.all([
          movieService.getTrending(),
          movieService.getPopular(),
          movieService.getTopRated(),
          movieService.getNowPlaying(),
          movieService.getUpcoming(),
        ]);
      setTrending(trendingRes.results);
      setPopular(popularRes.results);
      setTopRated(topRatedRes.results);
      setNowPlaying(nowPlayingRes.results);
      setUpcoming(upcomingRes.results);
    } catch (err: any) {
      setError(err.message || 'Failed to load movies');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  // Auto-rotate featured movie
  useEffect(() => {
    if (trending.length === 0) {return;}
    const interval = setInterval(() => {
      setFeaturedIndex(prev => (prev + 1) % Math.min(trending.length, 5));
    }, 5000);
    return () => clearInterval(interval);
  }, [trending]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchMovies();
  };

  const navigateToDetail = (movie: Movie) => {
    navigation.navigate('MovieDetail', {movieId: movie.id, title: movie.title});
  };

  if (loading) {
    return <LoadingSpinner fullScreen message="Loading movies..." />;
  }

  if (error) {
    return <ErrorView message={error} onRetry={fetchMovies} />;
  }

  const featuredMovie = trending[featuredIndex];

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={COLORS.secondary}
            colors={[COLORS.secondary]}
          />
        }>
        {/* Featured Hero Banner */}
        {featuredMovie && (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => navigateToDetail(featuredMovie)}>
            <View style={styles.heroContainer}>
              <Image
                source={{
                  uri: getImageUrl(featuredMovie.backdrop_path, 'w1280'),
                }}
                style={styles.heroImage}
                resizeMode="cover"
              />
              <View style={styles.heroOverlay}>
                <Text style={styles.heroTitle}>{featuredMovie.title}</Text>
                <Text style={styles.heroOverview} numberOfLines={2}>
                  {featuredMovie.overview}
                </Text>
                <View style={styles.heroMeta}>
                  <View style={styles.heroBadge}>
                    <Icon name="star" size={14} color={COLORS.star} />
                    <Text style={styles.heroRating}>
                      {featuredMovie.vote_average.toFixed(1)}
                    </Text>
                  </View>
                  <Text style={styles.heroYear}>
                    {new Date(featuredMovie.release_date).getFullYear()}
                  </Text>
                </View>
                {/* Dot indicators */}
                <View style={styles.dots}>
                  {Array.from({length: Math.min(trending.length, 5)}).map(
                    (_, i) => (
                      <View
                        key={i}
                        style={[
                          styles.dot,
                          i === featuredIndex && styles.dotActive,
                        ]}
                      />
                    ),
                  )}
                </View>
              </View>
            </View>
          </TouchableOpacity>
        )}

        <View style={styles.sectionsContainer}>
          <MovieSection
            title="🔥 Trending This Week"
            movies={trending}
            onMoviePress={navigateToDetail}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
          />

          <MovieSection
            title="🎬 Now Playing"
            movies={nowPlaying}
            onMoviePress={navigateToDetail}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
          />

          <MovieSection
            title="⭐ Top Rated"
            movies={topRated}
            onMoviePress={navigateToDetail}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
          />

          <MovieSection
            title="🎯 Popular"
            movies={popular}
            onMoviePress={navigateToDetail}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
          />

          <MovieSection
            title="📅 Upcoming"
            movies={upcoming}
            onMoviePress={navigateToDetail}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  heroContainer: {
    width: width,
    height: height * 0.55,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingBottom: 24,
    paddingTop: 80,
    backgroundColor: 'transparent',
  },
  heroTitle: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: {width: 0, height: 2},
    textShadowRadius: 4,
  },
  heroOverview: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
    marginTop: 8,
    lineHeight: 20,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: {width: 0, height: 1},
    textShadowRadius: 3,
  },
  heroMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 12,
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  heroRating: {
    color: COLORS.star,
    fontWeight: 'bold',
    fontSize: 14,
  },
  heroYear: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontWeight: '600',
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  dotActive: {
    backgroundColor: COLORS.secondary,
    width: 24,
  },
  sectionsContainer: {
    paddingTop: 20,
  },
});

export default HomeScreen;
