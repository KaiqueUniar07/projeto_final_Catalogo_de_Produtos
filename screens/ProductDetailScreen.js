import React from "react";
import { ScrollView, Text, Image, StyleSheet, View } from "react-native";

export default function ProductDetailScreen({ route }) {
  const { produto } = route.params;

  return (
    <ScrollView contentContainerStyle={estilos.container}>
      <Image source={{ uri: produto.image }} style={estilos.imagem} />
      <Text style={estilos.titulo}>{produto.title}</Text>
      <Text style={estilos.preco}>R$ {produto.price.toFixed(2)}</Text>
      <Text style={estilos.descricao}>{produto.description}</Text>
      <View style={estilos.categoriaContainer}>
        <Text style={estilos.categoriaLabel}>Categoria:</Text>
        <Text style={estilos.categoria}>{produto.category}</Text>
      </View>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    padding: 20,
    alignItems: "center",
  },
  imagem: { width: 200, height: 200, resizeMode: "contain", marginBottom: 20 },
  titulo: { fontSize: 20, fontWeight: "bold", textAlign: "center" },
  preco: { fontSize: 18, color: "#2a9d8f", marginVertical: 10 },
  descricao: { fontSize: 15, color: "#555", textAlign: "justify" },
  categoriaContainer: { flexDirection: "row", marginTop: 10 },
  categoriaLabel: { fontWeight: "bold" },
  categoria: { marginLeft: 5, fontStyle: "italic", color: "#666" },
});
