const BASE_URL = "https://fakestoreapi.com";

export async function getProdutos() {
  try {
    const resposta = await fetch(`${BASE_URL}/products`);
    if (!resposta.ok) throw new Error("Erro na requisição");
    return await resposta.json();
  } catch (erro) {
    throw new Error("Falha ao buscar produtos");
  }
}