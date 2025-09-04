import { StyleSheet, Text, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import  Home  from "../pages/Home";
import  Item  from "../pages/Item";

export default function HomeNavigator() {

  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator>
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Item" component={Item} />
    </Stack.Navigator>
  );
}

