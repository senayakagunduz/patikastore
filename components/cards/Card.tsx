import { IProduct } from "@/constants/data";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";

interface CardProps {
  products: IProduct[];
}
export default function Card({ products }: CardProps) {
  const renderProduct = ({ item }: { item: IProduct }) => (
    <View style={styles.cardContainer}>
      <Image
        source={{ uri: item.imgURL }}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
        {item.title}
      </Text>
      <Text style={styles.price}>{item.price}</Text>
    </View>
  );
  return (
    <View style={styles.container}>
      
      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  cardContainer: {
    flex: 1,
    margin: 5,
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 5,
  },
  price: {
    fontSize: 14,
    color: "#888",
    marginTop: 5,
  },
  image: {
    width: "100%",
    height: 150,
    borderRadius: 4,
  },
  row: {
    justifyContent: "space-between",
  },
});
