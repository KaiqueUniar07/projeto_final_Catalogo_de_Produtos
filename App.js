import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import ProductListScreen from "./screens/ProductListScreen";
import ProductDetailScreen from "./screens/ProductDetailScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Lista de Produtos" component={ProductListScreen} />
        <Stack.Screen name="Detalhes do Produto" component={ProductDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}