import { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as ImagePicker from 'expo-image-picker';
import { ImagePlus } from 'lucide-react-native';
import { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text } from 'react-native';

import { AppButton } from '../components/AppButton';
import { InfoCard } from '../components/InfoCard';
import { Screen } from '../components/Screen';
import { useAppColors } from '../hooks/useAppColors';
import { RootStackParamList } from '../navigation/types';
import { classifyThangka } from '../services/inferenceService';
import { useAppStore } from '../store/appStore';

type Props = NativeStackScreenProps<RootStackParamList, 'UploadImage'>;

export function UploadImageScreen({ navigation }: Props) {
  const colors = useAppColors();
  const [loading, setLoading] = useState(false);
  const addPrediction = useAppStore((state) => state.addPrediction);
  const threshold = useAppStore((state) => state.lowConfidenceThreshold);

  async function pickImage() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Photo access required', 'Allow photo access to classify saved Thangka images.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: false,
      quality: 0.9,
    });

    const uri = result.canceled ? undefined : result.assets[0]?.uri;
    if (!uri) {
      return;
    }

    setLoading(true);
    try {
      const prediction = await classifyThangka(uri, threshold);
      addPrediction(prediction);
      navigation.replace('Result', { prediction });
    } catch {
      Alert.alert('Recognition failed', 'The image could not be processed on this device.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen contentStyle={styles.content}>
      <InfoCard title="Choose a Thangka Photo">
        <Text style={[styles.copy, { color: colors.textMuted }]}>
          Select a clear image with the central figure visible. Cropped, blurred, or low-light photos may reduce confidence.
        </Text>
      </InfoCard>

      {loading ? <ActivityIndicator color={colors.primary} size="large" /> : null}
      <AppButton label="Open Gallery" icon={ImagePlus} onPress={pickImage} disabled={loading} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: 'center',
  },
  copy: {
    fontSize: 15,
    lineHeight: 22,
  },
});
