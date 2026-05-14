import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AlertTriangle, Heart, Home } from 'lucide-react-native';
import { Image, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '../components/AppButton';
import { InfoCard } from '../components/InfoCard';
import { Screen } from '../components/Screen';
import { useAppColors } from '../hooks/useAppColors';
import { RootStackParamList } from '../navigation/types';
import { useAppStore } from '../store/appStore';

type Props = NativeStackScreenProps<RootStackParamList, 'Result'>;

export function ResultScreen({ navigation, route }: Props) {
  const { prediction } = route.params;
  const colors = useAppColors();
  const toggleFavorite = useAppStore((state) => state.toggleFavorite);
  const isFavorite = useAppStore((state) => state.isFavorite(prediction.id, prediction.createdAt));
  const metadata = prediction.metadata;

  return (
    <Screen>
      <Image source={{ uri: prediction.imageUri }} style={styles.preview} resizeMode="cover" />

      <InfoCard>
        {prediction.lowConfidence ? (
          <View style={[styles.warning, { backgroundColor: colors.surfaceMuted }]}>
            <AlertTriangle color={colors.secondary} size={20} />
            <Text style={[styles.warningText, { color: colors.text }]}>
              Low-confidence match. Use this as a learning suggestion, not a confirmed identification.
            </Text>
          </View>
        ) : null}
        <Text style={[styles.name, { color: colors.text }]}>{prediction.label}</Text>
        <Text style={[styles.confidence, { color: colors.textMuted }]}>
          {Math.round(prediction.confidence * 100)}% confidence
        </Text>
      </InfoCard>

      <InfoCard title="Description">
        <Text style={[styles.copy, { color: colors.textMuted }]}>
          {metadata?.description ?? 'No local description is available for this class yet.'}
        </Text>
      </InfoCard>

      <InfoCard title="Symbolism and Meaning">
        <Text style={[styles.copy, { color: colors.textMuted }]}>{metadata?.symbolism ?? 'Symbolism metadata is pending.'}</Text>
      </InfoCard>

      <InfoCard title="Historical Context">
        <Text style={[styles.copy, { color: colors.textMuted }]}>
          {metadata?.historical_context ?? 'Historical context metadata is pending.'}
        </Text>
      </InfoCard>

      <InfoCard title="Related Information">
        <Text style={[styles.copy, { color: colors.textMuted }]}>Associated figure: {metadata?.associated_deity ?? 'Unknown'}</Text>
        <Text style={[styles.copy, { color: colors.textMuted }]}>Tradition: {metadata?.tradition ?? 'Unknown'}</Text>
        <Text style={[styles.copy, { color: colors.textMuted }]}>Region: {metadata?.region ?? 'Unknown'}</Text>
      </InfoCard>

      <View style={styles.actions}>
        <AppButton label={isFavorite ? 'Remove Favorite' : 'Save Favorite'} icon={Heart} onPress={() => toggleFavorite(prediction)} />
        <AppButton label="Back Home" icon={Home} variant="secondary" onPress={() => navigation.navigate('Main', { screen: 'Home' })} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  preview: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 8,
    backgroundColor: '#DDD6CC',
  },
  warning: {
    flexDirection: 'row',
    gap: 10,
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  warningText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
    fontWeight: '700',
  },
  name: {
    fontSize: 28,
    fontWeight: '900',
  },
  confidence: {
    fontSize: 15,
    fontWeight: '700',
  },
  copy: {
    fontSize: 15,
    lineHeight: 23,
  },
  actions: {
    gap: 12,
  },
});
