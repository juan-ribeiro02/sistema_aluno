# sistema de cadastro de alunos

Projeto para fins de aprendizado prático de node.js, docker e react, focado na validação e gerenciamento de dados de alunos.

## estrutura do projeto

- '/backend': API construida com node.js, express e zod (validação) .
- '/frontend': Interface construida com react.

## tecnologias utilizadas

- **Backend:** Node.js, Express, Yup/Zod (Validação)
- **Frontend:** React, Vite
- **Infraestrutura:** Docker

## como executar o backend

1. Abra o terminal e navegue ate a pasta do backend:
    ```bash
    cd backend

2. Instalar as dependencias:
    npm install

3. Executar o servidor em modo desenvolvimento(vai rodar em http://localhost:3333):
    npm run dev

## rotas da API

1. teste de funcionamento:
    URL: /healthcheck
    metodo: GET
    Resposta de sucesso (200 OK):
        {
            "status": "OK",
            "message": "Servidor rodando bem"
        }

2. Incluir Aluno:
    URL: /alunos
    metodo: POST
    Formato do corpo(JSON):
        {
            "nome": "nome do aluno",
            "email": "aluno@email.com",
            "idade": 20,
            "matricula": "1234-56789"
        }
    Regras de validação:
        nome: Obrigatório, entre 3 e 50 caracteres.
        email: Obrigatório, formato de e-mail válido.
        idade: Obrigatório, número inteiro entre 16 e 100 anos.
        matrícula: Obrigatório, padrão xxxx-xxxxx.
