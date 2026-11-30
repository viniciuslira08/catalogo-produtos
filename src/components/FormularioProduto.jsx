import { useState } from "react";

function FormularioProduto({ onAdicionar }) {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [descricao, setDescricao] = useState("");

  function enviar(evento) {
    evento.preventDefault();
    if (nome.trim() === "" || preco === "" || descricao.trim() === "") return;

    onAdicionar({
      nome: nome.trim(),
      preco: Number(preco),
      descricao: descricao.trim(),
    });
    setNome("");
    setPreco("");
    setDescricao("");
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
      <input
        type="text"
        placeholder="Descrição"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
      />
      <button type="submit">Adicionar produto</button>
    </form>
  );
}

export default FormularioProduto;