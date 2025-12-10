import Card from "@/components/cards/Card";
import SearchBar from "@/components/search-bar/SearchBar";
import products from "@/constants/data";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text style={styles.text}>Patistore</Text>
      <SearchBar />
      <View style={{ flex: 1 }}>
        <Card products={products} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 40,
    color: "red",
    fontWeight: "bold",
    marginTop: 2,
    marginLeft: 5,
  },
});
