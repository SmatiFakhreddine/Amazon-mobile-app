import { StyleSheet, Text, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Cart from "../pages/Cart";

export default function CartNavigator() {

  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator>
        <Stack.Screen name="Cart" component={Cart} />
    </Stack.Navigator>
  );
}

