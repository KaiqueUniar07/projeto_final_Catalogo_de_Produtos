import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function ProductCard({ produto, onPress }) {
  return (
    <TouchableOpacity style={estilos.card} onPress={onPress}>
      <Image source={{ uri: produto.image }} style={estilos.imagem} />
      <View style={estilos.info}>
        <Text style={estilos.titulo}>{produto.title}</Text>
        <Text style={estilos.preco}>R$ {produto.price.toFixed(2)}</Text>
      </View>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginBottom: 10,
    borderRadius: 8,
    padding: 10,
    alignItems: "center",
    elevation: 3,
  },
  imagem: { width: 70, height: 70, resizeMode: "contain" },
  info: { flex: 1, marginLeft: 10 },
  titulo: { fontSize: 15, fontWeight: "bold" },
  preco: { marginTop: 5, color: "#2a9d8f", fontWeight: "600" },
});
