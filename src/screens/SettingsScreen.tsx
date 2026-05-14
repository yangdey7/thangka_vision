import { Globe2, SlidersHorizontal } from 'lucide-react-native';
import { StyleSheet, Switch, Text, View } from 'react-native';

import { InfoCard } from '../components/InfoCard';
import { Screen } from '../components/Screen';
import { useAppColors } from '../hooks/useAppColors';
import { useAppStore } from '../store/appStore';

export function SettingsScreen() {
  const colors = useAppColors();
  const language = useAppStore((state) => state.language);
  const setLanguage = useAppStore((state) => state.setLanguage);
  const threshold = useAppStore((state) => state.lowConfidenceThreshold);
  const setThreshold = useAppStore((state) => state.setLowConfidenceThreshold);

  return (
    <Screen>
      <Text style={[styles.title, { color: colors.text }]}>Settings</Text>

      <InfoCard title="Language">
        <View style={styles.row}>
          <Globe2 color={colors.primary} />
          <View style={styles.rowCopy}>
            <Text style={[styles.rowTitle, { color: colors.text }]}>Dzongkha placeholders</Text>
            <Text style={[styles.copy, { color: colors.textMuted }]}>Keeps the structure ready for localized content.</Text>
          </View>
          <Switch value={language === 'dz'} onValueChange={(enabled) => setLanguage(enabled ? 'dz' : 'en')} />
        </View>
      </InfoCard>

      <InfoCard title="Recognition">
        <View style={styles.row}>
          <SlidersHorizontal color={colors.info} />
          <View style={styles.rowCopy}>
            <Text style={[styles.rowTitle, { color: colors.text }]}>Low-confidence threshold</Text>
            <Text style={[styles.copy, { color: colors.textMuted }]}>
              Current threshold: {Math.round(threshold * 100)}%. Toggle between standard and strict review.
            </Text>
          </View>
          <Switch value={threshold > 0.7} onValueChange={(enabled) => setThreshold(enabled ? 0.8 : 0.65)} />
        </View>
      </InfoCard>

      <InfoCard title="Offline Model">
        <Text style={[styles.copy, { color: colors.textMuted }]}>
          The app is configured for on-device TensorFlow Lite inference using the bundled classifier and local metadata.
        </Text>
      </InfoCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 30,
    fontWeight: '900',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rowCopy: {
    flex: 1,
    gap: 4,
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: '900',
  },
  copy: {
    fontSize: 14,
    lineHeight: 21,
  },
});
