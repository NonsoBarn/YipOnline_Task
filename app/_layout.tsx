import { Stack } from "expo-router";
import { ProductProvider } from "./components/ProductProvider";

export default function RootLayout() {
  return (
    <ProductProvider>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="add-product"
          options={{
            presentation: "modal",
            headerShown: false,
          }}
        />
      </Stack>
    </ProductProvider>
  );
}
