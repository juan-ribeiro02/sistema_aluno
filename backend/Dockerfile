#escolhe uma imagem base do Node.js (versão estável e leve)
FROM node:20-alpine

#cria uma pasta dentro do container onde o código vai morar
WORKDIR /app

#copia os arquivos que listam as nossas dependências
COPY package*.json ./

#instala as dependências dentro do container
RUN npm install

#copia o restante dos arquivos do nosso projeto para dentro do container
COPY . .

#avisa ao Docker que o nosso servidor roda na porta 3333
EXPOSE 3333

#comando que o container vai executar para ligar o servidor
CMD ["npm", "run", "dev"]