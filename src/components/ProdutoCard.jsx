function ProdutoCard({ nome, preco }) {
  return (
    <article>
      <h3>{nome}</h3>
      <strong>R$ {preco.toFixed(2)}</strong>
    </article>
  );
}

export default ProdutoCard;