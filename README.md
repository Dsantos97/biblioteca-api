# API Biblioteca

API REST desenvolvida com Node.js, Express e MongoDB para gerenciamento de livros.

## Funcionalidades

- Criar livro
- Listar livros
- Buscar livro por ID
- Atualizar livro
- Excluir livro

## Tecnologias

- Node.js
- Express
- MongoDB Atlas
- Mongoose

## Instalação

git clone <repositorio>

cd api-biblioteca

npm install

## Configuração

Criar arquivo .env

MONGO_URI=sua_string_de_conexao

PORT=3000

## Executar

npm run dev

## Rotas

GET /livros

POST /livros

PUT /livros/:id

DELETE /livros/:id