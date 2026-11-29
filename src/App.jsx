import ProdutoCard from "./components/ProdutoCard";
import { produtos } from "./data/produtos";

function App() {
  return (
    <main>
      <h1>Catálogo de Produtos</h1>
      {produtos.map((produto) => (
        <ProdutoCard
          key={produto.id}
          nome={produto.nome}
          preco={produto.preco}
        />
      ))}
    </main>
  );
}

export default App;