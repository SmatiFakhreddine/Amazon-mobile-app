import { StyleSheet, Text, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Profile from "../pages/Profile";

export default function ProfileNavigator() {

  const Stack = createNativeStackNavigator();
  
  return (
    <Stack.Navigator>
        <Stack.Screen name="Profile" component={Profile} />
    </Stack.Navigator>
  );
}

