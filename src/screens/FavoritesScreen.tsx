import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { Heart } from 'lucide-react-native';
import { StyleSheet, Text } from 'react-native';

import { PredictionListItem } from '../components/PredictionListItem';
import { Screen } from '../components/Screen';
import { useAppColors } from '../hooks/useAppColors';
import { RootStackParamList } from '../navigation/types';
import { useAppStore } from '../store/appStore';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function FavoritesScreen() {
  const colors = useAppColors();
  const navigation = useNavigation<Nav>();
  const favorites = useAppStore((state) => state.favorites);

  return (
    <Screen>
      <Text style={[styles.title, { color: colors.text }]}>Favorites</Text>
      {favorites.length === 0 ? (
        <Text style={[styles.empty, { color: colors.textMuted }]}>
          Saved recognitions will appear here for offline review.
        </Text>
      ) : (
        favorites.map((prediction) => (
          <PredictionListItem
            key={`${prediction.createdAt}-${prediction.id}`}
            prediction={prediction}
            onPress={() => navigation.navigate('Result', { prediction })}
          />
        ))
      )}
      {favorites.length === 0 ? <Heart color={colors.border} size={54} style={styles.emptyIcon} /> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 30,
    fontWeight: '900',
  },
  empty: {
    fontSize: 16,
    lineHeight: 23,
  },
  emptyIcon: {
    alignSelf: 'center',
    marginTop: 30,
  },
});
