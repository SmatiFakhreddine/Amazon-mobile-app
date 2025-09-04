import { useEffect } from "react";
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Image, Dimensions } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import Icon from "react-native-vector-icons/FontAwesome5";
import colors from "../theme/colors";
import fonts from "../theme/fonts";

  const { width } = Dimensions.get("window");

export default function Home() {

  const navigation = useNavigation();
  const dispatch = useDispatch();

  useEffect(() => {
    fetch("http://omardiaa.com/YouTube/ReactNative/amazonProducts.php", {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      }
    })
    .then(res => {
        return res.json();
    })
    .then(res => {
      dispatch({type: "ads/update", payload: res})
    })
  }, []);

  const ads = useSelector((state) => state.adsReducer[0]);

  return (
    <View style={styles.container}>
        <Text style={{
          fontSize: fonts.size.font18,
          fontWeight: fonts.weight.semibold,
          padding: 10
        }}>
            Result
        </Text>
        <View style={{
          backgroundColor: colors.primary,
          padding: 15,
          flexDirection: "row",
          gap: 10
        }}>
          <Icon name="map-marker-alt" size={fonts.size.font16} />
          <Text style={{fontSize: fonts.size.font16}}>
            Delivery to Tunis - Fakhreddine
          </Text>
        </View>
        <FlatList
        data={ads}
        numColumns={1}
        contentContainerStyle={{alignItems: "center"}}
        renderItem={
          ({item}) => 
          <TouchableOpacity 
          onPress={() => navigation.navigate("Item", item)}
          style={{
            width: "100%",
            flexDirection: "row",
            paddingVertical: 20,
            margin: 5,
            borderColor: colors.lightGrey,
            borderWidth: 1,
            backgroundColor: colors.lighterGrey
          }}
          >
          <View style={{flex: 2}}>
            <Image
              source={{ uri: item.imageLink }}
              style={{
                width: width * 0.3,
                height: width * 0.25
              }}
            />
          </View>
          <View style={{ flex: 3 }}>
            <Text numberOfLines={2} ellipsizeMode="tail">
              {item.description}
            </Text>
            <View style={{ flexDirection: "row", gap: 5 }}>
              <Text
                numberOfLines={1}
                style={{ fontWeight: "bold", fontSize: fonts.size.font18 }}
              >
                {item.price / 10}
              </Text>
              <Text style={{ textAlignVertical: "bottom" }}>TND</Text>
            </View>
          </View>
          </TouchableOpacity >
          }
        />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
