import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import {
  createNativeStackNavigator,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import { colors } from '../constants/theme';

import HomeScreen from '../screens/HomeScreen';
import ProgramEditorScreen from '../screens/ProgramEditorScreen';
import UpcomingWorkoutsScreen from '../screens/UpcomingWorkoutsScreen';

export type RootStackParamList = {
  Home: undefined;
  ProgramEditor: { mode: 'create' | 'edit' };
  UpcomingWorkouts: undefined;
};

export type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;
export type ProgramEditorScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'ProgramEditor'
>;
export type UpcomingWorkoutsScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'UpcomingWorkouts'
>;

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: colors.text,
          headerTitleStyle: { fontWeight: '700', fontSize: 17 },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.bg },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Тренировки' }}
        />
        <Stack.Screen
          name="ProgramEditor"
          component={ProgramEditorScreen}
          options={({ route }) => ({
            title:
              route.params.mode === 'create'
                ? 'Создать программу'
                : 'Изменить программу',
          })}
        />
        <Stack.Screen
          name="UpcomingWorkouts"
          component={UpcomingWorkoutsScreen}
          options={{ title: 'Ближайшие тренировки' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
