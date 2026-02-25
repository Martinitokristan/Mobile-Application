import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {COLORS} from '../constants/config';
import MovieCard from '../components/MovieCard';
import {useFavorites} from '../hooks/useFavorites';
import LoadingSpinner from '../components/LoadingSpinner';

const {width} = Dimensions.get('window');

const FavoritesScreen = ({navigation}: any) => {
  const {favorites, loading, toggleFavorite, isFavorite} = useFavorites();

  const navigateToDetail = (movie: any) => {
    navigation.navigate('MovieDetail', {movieId: movie.id, title: movie.title});
  };

  if (loading) {
    return <LoadingSpinner fullScreen message="Loading favorites..." />;
  }

  if (favorites.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Icon name="heart-outline" size={80} color={COLORS.textMuted} />
        <Text style={styles.emptyTitle}>No Favorites Yet</Text>
        <Text style={styles.emptySubtext}>
          Tap the heart icon on any movie to add it to your favorites
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {favorites.length} {favorites.length === 1 ? 'Movie' : 'Movies'}
        </Text>
      </View>
      <FlatList
        data={favorites}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.list}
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  list: {
    paddingHorizontal: 16,
  },
  row: {
    justifyContent: 'space-between',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 20,
  },
  emptySubtext: {
    color: COLORS.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 22,
  },
});

export default FavoritesScreen;
