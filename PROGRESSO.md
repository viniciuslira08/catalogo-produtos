# Progresso - Catálogo de Produtos

## Objetivo
- Aprender React construindo um catálogo de produtos com React e Vite
- Usar componentes reutilizáveis, props, useState, .map(), formulário controlado e useEffect com setTimeout
- Publicar o projeto em um repositório público no GitHub

## O que já foi feito
- Estrutura de pastas criada: src, components, pages e data
- React e Vite instalados com npm
- Arquivos base preenchidos: index.html, main.jsx, App.jsx e vite.config.js
- Projeto rodando no navegador em http://localhost:5173/ com o título "Catálogo de Produtos"
- Git iniciado e repositório público criado no GitHub, com push funcionando
- Primeiro componente em andamento: ProdutoCard

## O que aprendi
- O comando npm run dev liga o servidor do Vite e ele fica rodando de propósito; para parar, usa-se Ctrl+C
- O index.html tem uma div com id="root", e é nela que o React desenha a página
- O main.jsx pega essa div e coloca o componente App dentro dela
- O .gitignore impede que a pasta node_modules suba para o GitHub
- Um commit a cada etapa que funciona permite voltar ao último ponto bom com git restore
- Props são valores que um componente recebe de fora, como o nome e o preço do ProdutoCard

## Dúvidas
- Ainda sem dúvidas registradas nesta etapa

## Próximos passos
- Criar o ProdutoCard e mostrar dois produtos na tela
- Mover os produtos para src/data/produtos.js e listar com .map()
- Usar useState no catálogo
- Simular carregamento com useEffect e setTimeout
- Criar o formulário controlado para adicionar produtos
- Estilizar com CSS
- Tirar os prints finais e entregar o link do repositório