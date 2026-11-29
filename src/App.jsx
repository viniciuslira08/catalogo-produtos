import { useState, useEffect } from "react";
import ProdutoCard from "./components/ProdutoCard";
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

  return (
    <main>
      <h1>Catálogo de Produtos</h1>
      {carregando ? (
        <p>Carregando produtos...</p>
      ) : (
        produtos.map((produto) => (
          <ProdutoCard
            key={produto.id}
            nome={produto.nome}
            preco={produto.preco}
          />
        ))
      )}
    </main>
  );
}

export default App;