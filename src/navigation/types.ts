import { NavigatorScreenParams } from '@react-navigation/native';

import { Prediction } from '../models/thangka';

export type RootStackParamList = {
  Splash: undefined;
  Main: NavigatorScreenParams<MainTabParamList>;
  CameraScan: undefined;
  UploadImage: undefined;
  Result: { prediction: Prediction };
};

export type MainTabParamList = {
  Home: undefined;
  Learn: undefined;
  Favorites: undefined;
  History: undefined;
  Settings: undefined;
};
