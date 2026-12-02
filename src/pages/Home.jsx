import { useState, useEffect } from "react";
import ProdutoCard from "../components/ProdutoCard";
import FormularioProduto from "../components/FormularioProduto";
import { produtos as produtosMock } from "../data/produtos";

function Home() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProdutos(produtosMock);
      setCarregando(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  function adicionarProduto(novoProduto) {
    setProdutos((atual) => [
      ...atual,
      {
        id: Date.now(),
        imagem:
          "https://placehold.co/300x200?text=" +
          encodeURIComponent(novoProduto.nome),
        ...novoProduto,
      },
    ]);
  }

  return (
    <main>
      <h1>Catálogo de Produtos</h1>
      {carregando ? (
        <p>Carregando produtos...</p>
      ) : (
        <>
          <FormularioProduto onAdicionar={adicionarProduto} />
          {produtos.map((produto) => (
            <ProdutoCard
              key={produto.id}
              nome={produto.nome}
              preco={produto.preco}
              imagem={produto.imagem}
              descricao={produto.descricao}
            />
          ))}
        </>
      )}
    </main>
  );
}

export default Home;