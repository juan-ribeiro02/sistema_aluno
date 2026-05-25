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

Pode executar de duas formas: diretamente na sua máquina ou usando o docker

### Opção 1: usando docker

**Docker Desktop** tem que está aberto e rodando no seu computador.

1. **Construir a imagem do conteiner** (só precisa fazer na primeira vez ou se mudar algo no código):
    ```bash
    cd backend
    docker build -t sistema_aluno-backend .

2. **Criar e ligar o container**:
    ```bash
    docker run -p 3333:3333 --name container-backend sistema_aluno-backend

3. **Para ligar novamente nas próximas vezes**:
    ```bash
    docker start -a container-backend    

4. **Para desligar o container**:
    ```bash
    docker stop container-backend 

### Opção 2: usando a maquina

1. **Abra o terminal e navegue ate a pasta do backend**:
    ```bash
    cd backend

2. **Instalar as dependencias**:
    ```bash
    npm install

3. **Executar o servidor em modo desenvolvimento(vai rodar em http://localhost:3333)**:
    ```bash
    npm run dev

## rotas da API

### 1. teste de funcionamento:
    URL: /healthcheck
    metodo: GET
    Resposta de sucesso (200 OK):
        {
            "status": "OK",
            "message": "Servidor rodando bem"
        }

### 2. Incluir Aluno:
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

## Documentação das últimas mudanças e soluções de problemas

durante a fase de integração entre o Frondend (vite) e o Backend (Docker), foram indenficados e solucionados desafios de arquitetura de redes e segurança:

### 1. Liberação de Segurança (CORS)
* **Problema:** O navegador bloqueava as requisições enviadas do frontend ('localhost:5137') para o backend ('localhost:3333') devido à politica de mesma origem (*Same-Origin Policy*).
* **Solução:** Instalação e configuração dos pacotes `cors` e `@types/cors` no Node.js, inserindo o middleware `app.use(cors())` antes das rotas para permitir o compartilhamento de recursos entre origens diferentes.

### 2. Ajuste de Host no Ambiente Docker (`0.0.0.0`)
* **Problema:** O servidor Express estava configurado para rodar apenas localmente dentro do container. Isso impedia que a porta mapeada (`3333:3333`) fizesse a ponte corretamente com o sistema operacional hospedeiro (Windows/WSL2), gerando o erro `net::ERR_SOCKET_NOT_CONNECTED`.
* **Solução:** Alteração do método de escuta do Express no arquivo `server.ts` para aceitar conexões vindas de qualquer IP externo ao container:
  ```typescript
  app.listen(Number(PORT), '0.0.0.0', () => { ... });

### 3. Sincronização do Fluxo de Dados (Controle de Estado)

* **Problema:** Desalinhamento entre a estrutura do JSON que o Frontend lia no tratamento de erros (resultado.message) e o formato real enviado pelas validações do Zod no Backend (resultado.erro e resultado.detalhes).
* **Solução:** Correção na tipagem do cabeçalho da requisição para application/json e refatoração da função lidarComEnvio no React para ler as propriedades corretas do payload de erro retornado pela API.

### Integração com Bancos de Dados (MySQL via Docker Compose)

O projeto foi evoluido de um backend isolado para uma arquitetura multi-container utilizando **Docker Compose**.

* **Orquestração de Containers:** Criação do arquivo `docker-compose.yml` para gerenciar as imagens do Node.js (Backend) e MySQL 8.0 (Banco de Dados), centralizando portas, volumes de persistência e redes.
* **Segurança e Injeção de Variáveis:** Configuração do `process.env` no Node.js para ler dados sensíveis (usuário, senha e host do banco) injetados dinamicamente pelo ambiente do Docker, mantendo o código limpo de credenciais estáticas.
* **Configuração de Ambiente de Desenvolvimento:** Correção de escopo de tipagem global no VS Code com a criação e ajuste do `tsconfig.json` e instalação dos tipos do Node (`@types/node`), sanando erros de compilação em tempo de desenvolvimento.

### Persistência de Dados e Resolução de Conflitos de Porta

O fluxo de dados foi integrado, permitindo que as informações enviadas através do frontend atravessem a API e sejam gravadas permanentemente no banco de dados.

* **Query Parametrizada:** A rota `POST /alunos` foi refatorada para uma função assíncrona (`async/await`), utilizando placeholders (`?`) na execução do comando `INSERT INTO`. Isso garante a segurança da aplicação contra ataques de **SQL Injection**.
* **Tratamento de Duplicidade:** Implementação de um bloco `try/catch/finally` específico para capturar o código de erro `ER_DUP_ENTRY` do MySQL. Caso o usuário tente cadastrar um e-mail ou matrícula já existentes, a API intercepta a falha e retorna o status `400 (Bad Request)` com uma mensagem amigável.
* **Gerenciamento de Conexões:** Uso do método `conexao.release()` dentro do bloco `finally` para garantir que toda conexão aberta seja devolvida à piscina (*pool*), prevenindo vazamento de memória (*connection leaks*).