import React, { useEffect, useState } from "react";
import { View, FlatList, ActivityIndicator, Text } from "react-native";
import ProductCard from "../components/ProductCard";
import { getProdutos } from "../services/api";
import { globalStyles } from "../styles/globalStyles";

export default function ProductListScreen({ navigation }) {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    async function carregar() {
      try {
        const dados = await getProdutos();
        setProdutos(dados);
      } catch (e) {
        setErro(e.message);
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, []);

  if (carregando) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  if (erro) {
    return (
      <View style={globalStyles.center}>
        <Text style={globalStyles.error}>{erro}</Text>
      </View>
    );
  }

  return (
    <View style={globalStyles.container}>
      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard
            produto={item}
            onPress={() => navigation.navigate("Detalhes do Produto", { produto: item })}
          />
        )}
      />
    </View>
  );
}
