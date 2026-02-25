import React, {useState, useCallback} from 'react';
import {View, StyleSheet, Dimensions, ActivityIndicator} from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';

const {width} = Dimensions.get('window');
const PLAYER_HEIGHT = (width - 32) * (9 / 16);

interface VideoPlayerProps {
  videoKey: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({videoKey}) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const onReady = useCallback(() => {
    setLoading(false);
  }, []);

  const onError = useCallback((err: string) => {
    console.error('YouTube player error:', err);
    setError('Failed to load video');
    setLoading(false);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.playerWrapper}>
        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#E50914" />
          </View>
        )}
        {error ? (
          <View style={styles.errorContainer}>
            <ActivityIndicator size="large" color="#666" />
          </View>
        ) : (
          <YoutubePlayer
            height={PLAYER_HEIGHT}
            width={width - 32}
            videoId={videoKey}
            play={true}
            onReady={onReady}
            onError={onError}
            webViewStyle={styles.webview}
            initialPlayerParams={{
              controls: false,
              rel: false,
              iv_load_policy: 3,
            }}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 16,
  },
  playerWrapper: {
    width: width - 32,
    height: PLAYER_HEIGHT,
    backgroundColor: '#000',
    borderRadius: 8,
    overflow: 'hidden',
  },
  webview: {
    backgroundColor: '#000',
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
    zIndex: 10,
  },
  errorContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
  },
});

export default VideoPlayer;
