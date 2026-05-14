import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { useAppColors } from '../hooks/useAppColors';
import { Prediction } from '../models/thangka';

type Props = {
  prediction: Prediction;
  onPress: () => void;
};

export function PredictionListItem({ prediction, onPress }: Props) {
  const colors = useAppColors();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: colors.surface, borderColor: colors.border, opacity: pressed ? 0.8 : 1 },
      ]}
    >
      <Image source={{ uri: prediction.imageUri }} style={styles.thumbnail} />
      <View style={styles.copy}>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
          {prediction.label}
        </Text>
        <Text style={[styles.meta, { color: colors.textMuted }]} numberOfLines={1}>
          {Math.round(prediction.confidence * 100)}% confidence
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 74,
    borderRadius: 8,
    borderWidth: 1,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  thumbnail: {
    width: 54,
    height: 54,
    borderRadius: 6,
    backgroundColor: '#DDD6CC',
  },
  copy: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: '800',
  },
  meta: {
    fontSize: 13,
    fontWeight: '600',
  },
});
