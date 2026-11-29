import ProdutoCard from "./components/ProdutoCard";

function App() {
  return (
    <main>
      <h1>Catálogo de Produtos</h1>
      <ProdutoCard nome="Fone Bluetooth" preco={199.9} />
      <ProdutoCard nome="Mouse Gamer" preco={129.5} />
    </main>
  );
}

export default App;