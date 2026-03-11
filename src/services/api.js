import axios from "axios";

export const api = axios.create({
  baseURL: "https://dummyjson.com/products/category",
});

export const categoriasPermitidas = {
  masculino: ["mens-shirts", "mens-shoes", "mens-watches"],
  feminino: ["womens-bags", "womens-dresses", "womens-jewellery", "womens-shoes", "womens-watches"]
};

export async function buscarProdutosDaAba(abaSelecionada) {
  try {
    const categorias = categoriasPermitidas[abaSelecionada];
    
    const promessas = categorias.map(categoria => api.get(`/${categoria}`));
    
    const respostas = await Promise.all(promessas);
    
    let produtosCombinados = [];
    respostas.forEach(resposta => {
      produtosCombinados = [...produtosCombinados, ...resposta.data.products];
    });
    
    return produtosCombinados;
  } catch (error) {
    console.error("Erro ao buscar produtos:", error);
    throw error;
  }
}