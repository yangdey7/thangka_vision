import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { BookOpen, Camera, Heart, ImagePlus } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { AppButton } from '../components/AppButton';
import { InfoCard } from '../components/InfoCard';
import { Screen } from '../components/Screen';
import { useAppColors } from '../hooks/useAppColors';
import { RootStackParamList } from '../navigation/types';
import { useAppStore } from '../store/appStore';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function HomeScreen() {
  const colors = useAppColors();
  const navigation = useNavigation<Nav>();
  const favorites = useAppStore((state) => state.favorites.length);
  const history = useAppStore((state) => state.history.length);

  return (
    <Screen>
      <Animated.View entering={FadeInDown.duration(420)} style={styles.hero}>
        <Text style={[styles.eyebrow, { color: colors.secondary }]}>Offline-first educational assistant</Text>
        <Text style={[styles.title, { color: colors.text }]}>Recognize Thangka art and understand its meaning.</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          Scan camera images or classify saved photos, then learn the symbolism, figure, tradition, and context.
        </Text>
      </Animated.View>

      <View style={styles.actions}>
        <AppButton label="Scan Thangka" icon={Camera} onPress={() => navigation.navigate('CameraScan')} />
        <AppButton label="Upload Image" icon={ImagePlus} variant="secondary" onPress={() => navigation.navigate('UploadImage')} />
        <AppButton
          label="Learn About Thangkas"
          icon={BookOpen}
          variant="ghost"
          onPress={() => navigation.navigate('Main', { screen: 'Learn' })}
        />
      </View>

      <InfoCard title="Saved Results">
        <View style={styles.stats}>
          <View style={[styles.stat, { backgroundColor: colors.surfaceMuted }]}>
            <Heart color={colors.primary} size={22} />
            <Text style={[styles.statValue, { color: colors.text }]}>{favorites}</Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>Favorites</Text>
          </View>
          <View style={[styles.stat, { backgroundColor: colors.surfaceMuted }]}>
            <Camera color={colors.info} size={22} />
            <Text style={[styles.statValue, { color: colors.text }]}>{history}</Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>Scans</Text>
          </View>
        </View>
      </InfoCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingTop: 14,
    gap: 10,
  },
  eyebrow: {
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 30,
    lineHeight: 37,
    fontWeight: '900',
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
  },
  actions: {
    gap: 12,
  },
  stats: {
    flexDirection: 'row',
    gap: 12,
  },
  stat: {
    flex: 1,
    minHeight: 104,
    borderRadius: 8,
    padding: 14,
    justifyContent: 'center',
    gap: 6,
  },
  statValue: {
    fontSize: 26,
    fontWeight: '900',
  },
  statLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
});
