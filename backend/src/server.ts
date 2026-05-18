import express from 'express';
import { criarAlunoSchema } from './validators/alunoValidator'; //importa o molde

const app = express();

app.use(express.json()); //habilita o reconhecimento de JSON no corpo das requisições

//roda o teste
app.get('/healthcheck', (req, res) => {
    res.json({ status: 'OK', message: 'Servidor rodando bem'});
});

//rota: incluir aluno
app.post('/alunos', (req, res) => {
    try{
        const validacao = criarAlunoSchema.safeParse(req.body);

        //se a validacao nao funcionar
        if(!validacao.success){
            res.status(400).json({ //retorna o erro e lista eles
                erro: "Dados inválidos",
                detalhes: validacao.error.flatten().fieldErrors //formata o erro
            });
            return;
        }

        //quando passa pega os dados limpos
        const novoAluno = validacao.data;

        //nao tem BG por enquanto entao vai simular que salva
        res.status(201).json({
            mensagem: "Aluno incluído com sucesso!",
            aluno: {
                id: Math.floor(Math.random() * 1000), //simula um id gerado pelo banco?
                ...novoAluno
            }
        });
    } catch (error) {
        res.status(500).json({ erro: "Erro interno no servidor" });
    }
});

const PORT = 3333;
app.listen(PORT, () => {
    console.log('Servidor rodando em http://localhost:${PORT}');
});