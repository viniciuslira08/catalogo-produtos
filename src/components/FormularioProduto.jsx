import { useState } from "react";

function FormularioProduto({ onAdicionar }) {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");

  function enviar(evento) {
    evento.preventDefault();
    if (nome.trim() === "" || preco === "") return;

    onAdicionar({ nome: nome.trim(), preco: Number(preco) });
    setNome("");
    setPreco("");
  }

  return (
    <form onSubmit={enviar}>
      <input
        type="text"
        placeholder="Nome do produto"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <input
        type="number"
        step="0.01"
        placeholder="Preço"
        value={preco}
        onChange={(e) => setPreco(e.target.value)}
      />
      <button type="submit">Adicionar produto</button>
    </form>
  );
}

export default FormularioProduto;