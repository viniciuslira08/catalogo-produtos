# Progresso do Projeto: Catálogo de Produtos

Projeto de estudo em React com Vite, que exibe um catálogo de produtos com cadastro de novos itens.

## Etapa 1: Criação do projeto

Criação do projeto com React e Vite, instalação das dependências e teste do servidor de desenvolvimento com `npm run dev`.

## Etapa 2: Controle de versão

Inicialização do Git, conexão com o repositório público no GitHub e primeiros commits.

## Etapa 3: Componente ProdutoCard

Criação do componente `ProdutoCard`, que recebe nome, preço, imagem e descrição por props e exibe os dados do produto em um card.

## Etapa 4: Lista de produtos

Criação de uma lista de produtos em `src/data/produtos.js`, guardada no state e renderizada com `.map()`, usando `key` em cada card.

## Etapa 5: Favoritar produtos

Inclusão de um botão Favoritar em cada card, controlado com `useState`.

## Etapa 6: Carregamento simulado

Uso de `useEffect` com `setTimeout` para simular o carregamento dos produtos. Durante 2 segundos aparece a mensagem "Carregando produtos...", e depois a lista é exibida.

## Etapa 7: Formulário controlado

Criação do componente `FormularioProduto`, com campos nome, preço e descrição, todos obrigatórios e controlados por state. Ao enviar, o produto é adicionado à lista e os campos são limpos. Produtos cadastrados pelo formulário recebem uma imagem placeholder com o nome do produto.

## Etapa 8: Estilização

Uso de CSS para alinhar os cards, organizar o formulário e melhorar a aparência geral da página.

## Etapa 9: Imagens locais

Adição das imagens dos produtos (fone, mouse e teclado) na pasta `src/assets`, importadas em `src/data/produtos.js` e exibidas nos cards.

## Etapa 10: Organização em pages

Criação da pasta `src/pages` com o arquivo `Home.jsx`, que passou a concentrar a lógica do catálogo (state, `useEffect`, cadastro e renderização da lista). O `App.jsx` ficou apenas renderizando o componente `Home`.

## Estrutura final

- `src/components`: `ProdutoCard` e `FormularioProduto`
- `src/pages`: `Home`
- `src/assets`: imagens dos produtos
- `src/data`: lista inicial de produtos
- `src/App.jsx`: ponto de entrada que renderiza a página