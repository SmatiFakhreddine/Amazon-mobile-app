import { StyleSheet, Text, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from "react-native-vector-icons/FontAwesome5";
import colors from "../theme/colors";
import fonts from "../theme/fonts";
import HomeNavigator from "./HomeNavigator";
import ProfileNavigator from "./ProfileNavigator";
import CartNavigator from "./CartNavigator";

export default function Tabs() {
  
  const Tab = createBottomTabNavigator();

  return (
    <Tab.Navigator>
      <Tab.Screen
       name="HomeNavigator" 
       component={HomeNavigator} 
       options={{
        tabBarIcon: (({focused}) => 
        <Icon name="home" 
          size={fonts.size.font18}
          color={focused ? colors.secondary : colors.black}
        />),
        headerShown: false,
        title: ""
      }} 
       />
      <Tab.Screen 
      name="ProfileNavigator" 
      component={ProfileNavigator} 
      options={{
        tabBarIcon: (({focused}) => 
        <Icon name="user" 
          size={fonts.size.font18}
          color={focused ? colors.secondary : colors.black}
        />),
        headerShown: false,
        title: ""
      }}  
      />
      <Tab.Screen 
      name="CartNavigator" 
      component={CartNavigator} 
      options={{
        tabBarIcon: (({focused}) => 
        <Icon name="shopping-cart"
          size={fonts.size.font18}
          color={focused ? colors.secondary : colors.black}
        />),
        headerShown: false,
        title: ""
      }} 
      />
    </Tab.Navigator>
  );
}

