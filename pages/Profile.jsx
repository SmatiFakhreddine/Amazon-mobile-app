import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';
import colors from "../theme/colors";
import fonts from "../theme/fonts";
import { Dimensions } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome5";
import img from "../assets/unnamed.jpg";

const { width } = Dimensions.get("window");

export default function Profile() {
  
  return (
    <View style={styles.container}>
        <Image
          source={img}
          style={{
            width: width * 0.6,
            height: width * 0.9,
            borderWidth: 3,
            borderColor: colors.black,
            borderRadius: width * 0.5
          }}
        />
        <View>
          <Text style={{
            fontSize: fonts.size.font18,
            fontWeight: fonts.weight.semibold,
            margin: 10,
            padding: 10
          }}>
              Fakhreddine Smati 
          </Text>
          <Text style={{
            fontSize: fonts.size.font16,
            fontWeight: fonts.weight.regular,
            margin: 10
          }}>
            Web & Mobile Developer
          </Text>
        </View>
        <Icon name="map-marker-alt" size={fonts.size.font14} style={{margin: 10}} />
        <Text style={{fontSize: fonts.size.font14}}>
          Jedaida - Tunisia
        </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
