import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { RootStackParamList } from '../navigation/types';
import { palette } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export function SplashScreen({ navigation }: Props) {
  useEffect(() => {
    const timer = setTimeout(() => navigation.replace('Main', { screen: 'Home' }), 900);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <LinearGradient colors={[palette.maroon, palette.deepInk]} style={styles.container}>
      <View style={styles.mark}>
        <Text style={styles.markText}>TV</Text>
      </View>
      <Text style={styles.title}>ThangkaVision</Text>
      <Text style={styles.subtitle}>Offline recognition and cultural learning</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  mark: {
    width: 86,
    height: 86,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: palette.gold,
    marginBottom: 18,
  },
  markText: {
    color: palette.gold,
    fontSize: 30,
    fontWeight: '900',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: 0,
  },
  subtitle: {
    color: '#F1DDBB',
    marginTop: 8,
    fontSize: 15,
    textAlign: 'center',
  },
});
