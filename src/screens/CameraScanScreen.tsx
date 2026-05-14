import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Camera as CameraIcon, ImagePlus } from 'lucide-react-native';
import { useRef, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '../components/AppButton';
import { Screen } from '../components/Screen';
import { useAppColors } from '../hooks/useAppColors';
import { RootStackParamList } from '../navigation/types';
import { classifyThangka } from '../services/inferenceService';
import { useAppStore } from '../store/appStore';

type Props = NativeStackScreenProps<RootStackParamList, 'CameraScan'>;

export function CameraScanScreen({ navigation }: Props) {
  const colors = useAppColors();
  const camera = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [loading, setLoading] = useState(false);
  const addPrediction = useAppStore((state) => state.addPrediction);
  const threshold = useAppStore((state) => state.lowConfidenceThreshold);

  async function captureAndClassify() {
    if (!camera.current) {
      return;
    }

    setLoading(true);
    try {
      const photo = await camera.current.takePictureAsync({ quality: 0.9 });
      if (!photo?.uri) {
        throw new Error('No photo URI returned');
      }

      const uri = photo.uri;
      const prediction = await classifyThangka(uri, threshold);
      addPrediction(prediction);
      navigation.replace('Result', { prediction });
    } catch {
      Alert.alert('Scan failed', 'The camera image could not be processed.');
    } finally {
      setLoading(false);
    }
  }

  if (!permission?.granted) {
    return (
      <Screen contentStyle={styles.center}>
        <CameraIcon color={colors.primary} size={42} />
        <Text style={[styles.title, { color: colors.text }]}>Camera permission is required</Text>
        <Text style={[styles.copy, { color: colors.textMuted }]}>
          ThangkaVision uses the camera only for on-device recognition.
        </Text>
        <AppButton label="Allow Camera" icon={CameraIcon} onPress={requestPermission} />
      </Screen>
    );
  }

  return (
    <Screen scroll={false} contentStyle={styles.full}>
      <View style={[styles.cameraFrame, { borderColor: colors.border }]}>
        <CameraView ref={camera} style={StyleSheet.absoluteFill} facing="back" />
        <View style={[styles.guide, { borderColor: colors.secondary }]} />
      </View>
      <View style={styles.controls}>
        <Text style={[styles.copy, { color: colors.textMuted }]}>Center the main figure, avoid glare, then scan.</Text>
        {loading ? <ActivityIndicator color={colors.primary} /> : null}
        <AppButton label="Capture and Recognize" icon={CameraIcon} onPress={captureAndClassify} disabled={loading} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  full: {
    padding: 16,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraFrame: {
    flex: 1,
    overflow: 'hidden',
    borderRadius: 8,
    borderWidth: 1,
    backgroundColor: '#000000',
  },
  guide: {
    position: 'absolute',
    left: '12%',
    right: '12%',
    top: '16%',
    bottom: '16%',
    borderWidth: 2,
    borderRadius: 8,
  },
  controls: {
    paddingTop: 14,
    gap: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
  },
  copy: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
});
