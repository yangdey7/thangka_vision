import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { Trash2 } from 'lucide-react-native';
import { StyleSheet, Text } from 'react-native';

import { AppButton } from '../components/AppButton';
import { PredictionListItem } from '../components/PredictionListItem';
import { Screen } from '../components/Screen';
import { useAppColors } from '../hooks/useAppColors';
import { RootStackParamList } from '../navigation/types';
import { useAppStore } from '../store/appStore';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function HistoryScreen() {
  const colors = useAppColors();
  const navigation = useNavigation<Nav>();
  const history = useAppStore((state) => state.history);
  const clearHistory = useAppStore((state) => state.clearHistory);

  return (
    <Screen>
      <Text style={[styles.title, { color: colors.text }]}>Scan History</Text>
      {history.length > 0 ? <AppButton label="Clear History" icon={Trash2} variant="ghost" onPress={clearHistory} /> : null}
      {history.length === 0 ? (
        <Text style={[styles.empty, { color: colors.textMuted }]}>Recent scans and uploaded image recognitions will appear here.</Text>
      ) : (
        history.map((prediction) => (
          <PredictionListItem
            key={`${prediction.createdAt}-${prediction.id}`}
            prediction={prediction}
            onPress={() => navigation.navigate('Result', { prediction })}
          />
        ))
      )}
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
});
