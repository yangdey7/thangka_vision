import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BookOpen, Heart, History, Home, Settings } from 'lucide-react-native';

import { CameraScanScreen } from '../screens/CameraScanScreen';
import { FavoritesScreen } from '../screens/FavoritesScreen';
import { HistoryScreen } from '../screens/HistoryScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { LearnScreen } from '../screens/LearnScreen';
import { ResultScreen } from '../screens/ResultScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { SplashScreen } from '../screens/SplashScreen';
import { UploadImageScreen } from '../screens/UploadImageScreen';
import { MainTabParamList, RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tabs = createBottomTabNavigator<MainTabParamList>();

function MainTabs() {
  return (
    <Tabs.Navigator
      screenOptions={{
        headerShown: false,
        tabBarLabelStyle: { fontSize: 12, fontWeight: '700' },
      }}
    >
      <Tabs.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: ({ color }) => <Home color={color} /> }} />
      <Tabs.Screen name="Learn" component={LearnScreen} options={{ tabBarIcon: ({ color }) => <BookOpen color={color} /> }} />
      <Tabs.Screen name="Favorites" component={FavoritesScreen} options={{ tabBarIcon: ({ color }) => <Heart color={color} /> }} />
      <Tabs.Screen name="History" component={HistoryScreen} options={{ tabBarIcon: ({ color }) => <History color={color} /> }} />
      <Tabs.Screen name="Settings" component={SettingsScreen} options={{ tabBarIcon: ({ color }) => <Settings color={color} /> }} />
    </Tabs.Navigator>
  );
}

export function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShadowVisible: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen name="CameraScan" component={CameraScanScreen} options={{ title: 'Scan Thangka' }} />
      <Stack.Screen name="UploadImage" component={UploadImageScreen} options={{ title: 'Upload Image' }} />
      <Stack.Screen name="Result" component={ResultScreen} options={{ title: 'Recognition Result' }} />
    </Stack.Navigator>
  );
}
