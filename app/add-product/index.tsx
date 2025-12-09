import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useProducts } from "../components/ProductProvider";
import { Product } from "../constants/types";

interface FormData {
  name: string;
  price: string;
  photo: string;
}

const AddProductScreen = () => {
  const { state, dispatch } = useProducts();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    price: "",
    photo: "",
  });

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Permission needed", "Please grant camera roll permissions");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setFormData({ ...formData, photo: result.assets[0].uri });
    }
  };

  const handleAdd = () => {
    if (!formData.name.trim() || !formData.price) {
      Alert.alert("Missing Information", "Please fill in all fields");
      return;
    }

    if (state.products.length >= 5) {
      Alert.alert("Limit Reached", "Maximum 5 products allowed");
      return;
    }

    const newProduct: Product = {
      id: Date.now().toString(),
      name: formData.name.trim(),
      price: formData.price,
      photo: formData.photo,
    };

    dispatch({ type: "ADD_PRODUCT", payload: newProduct });
    router.back();
  };

  return (
    <View style={styles.modalContainer}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.modalHeader}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.closeButton}
        >
          <Ionicons name="close" size={28} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.modalTitle}>Add Product</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView style={styles.modalContent}>
        {/* Photo Upload */}
        <TouchableOpacity
          onPress={pickImage}
          style={styles.photoUpload}
          activeOpacity={0.7}
        >
          {formData.photo ? (
            <Image
              source={{ uri: formData.photo }}
              style={styles.photoPreview}
            />
          ) : (
            <>
              <Ionicons name="camera-outline" size={48} color="#9CA3AF" />
              <Text style={styles.photoUploadText}>Add Photo</Text>
              <Text style={styles.photoUploadSubtext}>Tap to upload</Text>
            </>
          )}
        </TouchableOpacity>

        {/* Product Name */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Product Name</Text>
          <TextInput
            style={styles.input}
            value={formData.name}
            onChangeText={(text) => setFormData({ ...formData, name: text })}
            placeholder="Enter product name"
            placeholderTextColor="#9CA3AF"
          />
        </View>

        {/* Price */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Price</Text>
          <View style={styles.priceInputContainer}>
            <Text style={styles.currencySign}>N</Text>
            <TextInput
              style={styles.priceInput}
              value={formData.price}
              onChangeText={(text) => setFormData({ ...formData, price: text })}
              placeholder="0.00"
              placeholderTextColor="#9CA3AF"
              keyboardType="decimal-pad"
            />
          </View>
        </View>

        {/* Add Button */}
        <TouchableOpacity
          onPress={handleAdd}
          disabled={
            !formData.name.trim() ||
            !formData.price ||
            state.products.length >= 5
          }
          style={[
            styles.addButton,
            (!formData.name.trim() ||
              !formData.price ||
              state.products.length >= 5) &&
              styles.addButtonDisabled,
          ]}
          activeOpacity={0.8}
        >
          <Text style={styles.addButtonText}>Add Product</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 60,
    paddingBottom: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  closeButton: {
    padding: 4,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  modalContent: {
    flex: 1,
    padding: 16,
  },
  photoUpload: {
    width: "100%",
    height: 192,
    backgroundColor: "#F9FAFB",
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#D1D5DB",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
    overflow: "hidden",
  },
  photoPreview: {
    width: "100%",
    height: "100%",
  },
  photoUploadText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
    marginTop: 8,
  },
  photoUploadSubtext: {
    fontSize: 14,
    color: "#9CA3AF",
    marginTop: 4,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#111827",
  },
  priceInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 16,
  },
  currencySign: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
    marginRight: 4,
  },
  priceInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
    color: "#111827",
  },
  addButton: {
    backgroundColor: "#111827",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  addButtonDisabled: {
    backgroundColor: "#D1D5DB",
  },
  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default AddProductScreen;
