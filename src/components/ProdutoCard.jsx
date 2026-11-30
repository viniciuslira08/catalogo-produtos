import { useState } from "react";

function ProdutoCard({ nome, preco, imagem, descricao }) {
  const [favorito, setFavorito] = useState(false);

  return (
    <article>
      <img src={imagem} alt={nome} />
      <div>
        <h3>{nome}</h3>
        <p>{descricao}</p>
        <strong>R$ {preco.toFixed(2)}</strong>
      </div>
      <button onClick={() => setFavorito(!favorito)}>
        {favorito ? "★ Favorito" : "☆ Favoritar"}
      </button>
    </article>
  );
}

export default ProdutoCard;