import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {Movie} from '../types/movie';
import MovieCard from './MovieCard';
import {COLORS} from '../constants/config';

interface MovieSectionProps {
  title: string;
  movies: Movie[];
  onMoviePress: (movie: Movie) => void;
  onSeeAll?: () => void;
  isFavorite?: (id: number) => boolean;
  onToggleFavorite?: (movie: Movie) => void;
}

const MovieSection: React.FC<MovieSectionProps> = ({
  title,
  movies,
  onMoviePress,
  onSeeAll,
  isFavorite,
  onToggleFavorite,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {onSeeAll && (
          <TouchableOpacity onPress={onSeeAll}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        )}
      </View>
      <FlatList
        data={movies}
        keyExtractor={item => item.id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({item}) => (
          <MovieCard
            movie={item}
            onPress={onMoviePress}
            isFavorite={isFavorite ? isFavorite(item.id) : false}
            onToggleFavorite={onToggleFavorite}
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  title: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: 'bold',
  },
  seeAll: {
    color: COLORS.secondary,
    fontSize: 14,
    fontWeight: '600',
  },
  list: {
    paddingLeft: 16,
  },
});

export default MovieSection;
