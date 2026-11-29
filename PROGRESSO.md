# Progresso - Catálogo de Produtos

## Objetivo
- Construir um catálogo de produtos com React e Vite, aprendendo um passo por vez
- Usar componentes reutilizáveis, props, useState, .map(), formulário controlado e useEffect com setTimeout
- Publicar o projeto em um repositório público no GitHub

## O que já foi feito
- Criada a estrutura de pastas e arquivos do projeto
- Repositório criado no GitHub e primeiro commit enviado
- React e Vite instalados
- Arquivos base preenchidos: index.html, main.jsx, vite.config.js e App.jsx
- Criado o componente ProdutoCard, que recebe nome e preco por props
- Criada a lista de produtos em src/data/produtos.js
- Lista exibida no App.jsx com .map() e key
- Botão de favorito no ProdutoCard usando useState
- Simulação de carregamento no App.jsx com useEffect e setTimeout de 2 segundos

## Aprendizados
- O Vite roda um servidor local em http://localhost:5173/ e ele deve ficar ligado enquanto eu trabalho; para encerrar, Ctrl+C no terminal
- O arquivo main.jsx liga o React à div com id root do index.html
- O .gitignore evita enviar a pasta node_modules para o GitHub
- Cada commit é um ponto salvo que posso restaurar depois
- Props são os dados que um componente recebe de fora, como nome e preco no ProdutoCard
- .map() percorre a lista e cria um componente para cada item; a prop key identifica cada item pelo id
- useState guarda um valor que muda; quando o valor muda, o React atualiza a tela, e cada card tem o seu próprio estado
- useEffect com [] roda uma vez, quando a página abre; o clearTimeout dentro do return cancela o temporizador se o componente sair da tela
- Antes de colar um código, conferir se a aba aberta é o arquivo certo

## Dúvidas
- Como fechar a caixa "Ask about commands" do terminal do VS Code
- Qual código vai no FormularioProduto.jsx (resposta: fica vazio até chegarmos ao formulário)

## Próximos passos
- Criar o formulário controlado em FormularioProduto.jsx para cadastrar novos produtos
- Adicionar o produto novo à lista usando o estado
- Estilizar a página com CSS em index.css
- Tirar os prints finais (até 10 imagens)
- Conferir se o repositório está público e enviar o link