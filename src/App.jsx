import { useState, useEffect } from "react";
import ProdutoCard from "./components/ProdutoCard";
import FormularioProduto from "./components/FormularioProduto";
import { produtos as produtosMock } from "./data/produtos";

function App() {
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
    const id = Date.now();
    setProdutos((atual) => [
      ...atual,
      {
        id: id,
        imagem: "https://picsum.photos/seed/" + id + "/300/200",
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

export default App;