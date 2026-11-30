# Progresso do projeto catalogo-produtos

Projeto de estudo de React com Vite: um catálogo de produtos com componentes reutilizáveis, estado, lista, formulário controlado, carregamento simulado e CSS.

Repositório: https://github.com/viniciuslira08/catalogo-produtos.git

## Estrutura inicial
- Criei a pasta do projeto e a estrutura inicial de arquivos, incluindo este `PROGRESSO.md`
- Commit `547b9ee`: "Estrutura inicial do projeto"

## Instalação do React e Vite
- Instalei o React com o Vite e rodei o servidor local
- Commit `a488865`: "Instala React e Vite"

## Componente ProdutoCard com props
- Criei o componente `ProdutoCard.jsx` para exibir nome e preço
- Commit `a2a1bac`: "Cria ProdutoCard com props"

## Lista de produtos com map
- Criei `src/data/produtos.js` com três produtos mockados: Fone Bluetooth, Mouse Gamer e Teclado Mecânico
- Exibi os produtos usando `.map()`
- Commit `ed1eb09`: "Lista produtos com map"

## Favoritar com useState
- Adicionei o botão de favoritar no `ProdutoCard`
- Commit `57c3445`: "Adiciona favorito com useState"

## Carregamento simulado com useEffect
- Usei `useEffect` com `setTimeout` de 2000 ms para mostrar "Carregando produtos..." antes da lista
- Atualizei este `PROGRESSO.md`
- Commits `bb77bd8` e `c4ceb5d`: "Atualiza PROGRESSO.md e simula carregamento com useEffect"

## Formulário controlado e CSS
- Retomei o projeto e confirmei que o carregamento simulado funciona
- Criei o `FormularioProduto.jsx` com formulário controlado (campos nome e preço)
- Conectei o formulário ao `App.jsx` com a função `adicionarProduto`
- Testei cadastrando o produto "Monitor" a R$ 780,00
- Commit `e83a6bb`: "Adiciona formulário controlado de produtos"
- Estilizei a página com CSS em `src/index.css`
- Commit `c41581e`: "Adiciona estilos com CSS"
- Atualizei este `PROGRESSO.md` com a evolução do projeto

### Comandos do Git usados nesta etapa
- `git add . && git commit -m "Adiciona formulário controlado de produtos" && git push`
- `git add . && git commit -m "Adiciona estilos com CSS" && git push`
- `git status`