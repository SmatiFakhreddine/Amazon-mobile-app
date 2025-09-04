import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from "react-redux";
import adsReducer from "./reducers/adsReducer";
import cartReducer from "./reducers/cartReducer";
import Tabs from "./navigation/Tabs.jsx";

export default function App() {

const Stack = createNativeStackNavigator();
const store = configureStore({ reducer: { cartReducer: cartReducer, adsReducer: adsReducer }});

  return (
    <Provider store={store} >
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Tabs" component={Tabs} options={{headerShown: false}} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}

const styles = {
  container: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    backgroundColor: "#f0f"
  }
};
