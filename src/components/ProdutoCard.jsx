import { useState } from "react";

function ProdutoCard({ nome, preco }) {
  const [favorito, setFavorito] = useState(false);

  return (
    <article>
      <h3>{nome}</h3>
      <strong>R$ {preco.toFixed(2)}</strong>
      <button onClick={() => setFavorito(!favorito)}>
        {favorito ? "★ Favorito" : "☆ Favoritar"}
      </button>
    </article>
  );
}

export default ProdutoCard;