// app/components/ProductItem.tsx
import { Ionicons } from "@expo/vector-icons";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export interface Product {
  id: string;
  name: string;
  price: string;
  photo: string;
}

interface ProductItemProps {
  product: Product;
  onDelete: () => void;
}

const ProductItem = ({ product, onDelete }: ProductItemProps) => {
  const handleDelete = () => {
    Alert.alert(
      "Delete Product",
      "Are you sure you want to delete this product?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", onPress: onDelete, style: "destructive" },
      ]
    );
  };

  return (
    <View style={styles.productCard}>
      <View style={styles.productImage}>
        {product.photo ? (
          <Image
            source={{ uri: product.photo }}
            style={styles.productImageImg}
          />
        ) : (
          <Ionicons name="cube-outline" size={32} color="#9CA3AF" />
        )}
      </View>

      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={styles.productCategory}>Product</Text>
        <Text style={styles.productPrice}>
          ${parseFloat(product.price).toFixed(2)}
        </Text>
      </View>

      <TouchableOpacity onPress={handleDelete} style={styles.deleteButton}>
        <Ionicons name="close" size={24} color="#6B7280" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  productCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  productImage: {
    width: 80,
    height: 80,
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  productImageImg: {
    width: "100%",
    height: "100%",
  },
  productInfo: {
    flex: 1,
    marginLeft: 12,
  },
  productName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
  },
  productCategory: {
    fontSize: 13,
    color: "#6B7280",
    marginBottom: 8,
  },
  productPrice: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
  },
  deleteButton: {
    padding: 8,
  },
});

export default ProductItem;
