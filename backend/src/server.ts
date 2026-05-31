import express from 'express';
import cors from 'cors';
import { criarAlunoSchema } from './validators/alunoValidator'; //importa o molde
import pool, { inicializarBanco } from './database';
import { error } from 'node:console';

const app = express();

app.use(cors());//habilita a permissao para nao ter problemas de SOP
app.use(express.json()); //habilita o reconhecimento de JSON no corpo das requisições

//roda o teste
app.get('/healthcheck', (req, res) => {
    res.json({ status: 'OK', message: 'Servidor rodando bem'});
});

//rota: incluir aluno
app.post('/alunos', async (req, res) => {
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

        //pega os dados cadastrados 
        const {nome, email, idade, matricula} = validacao.data;

        //pega a conexao com o banco de dados
        const conexao = await pool.getConnection();

        try{
            //executa o sql usando queries parametrizados (?) contra SQL INJECTION
            await conexao.query(
                'INSERT INTO alunos (nome, email, idade, matricula) VALUES (?, ?, ?, ?);',
                [nome, email, idade, matricula]
            );

            //fala para o react que deu bom
            res.status(201).json({
                mensagem: "Aluno cadastrado com sucesso no MySQL!",
                aluno: {nome, email, idade, matricula}
            });

        } catch (erroBanco: any) {
            //tratamento de erros para dados duplicados (email ou matricula)
            if(erroBanco.code == 'ER_DUP_ENTRY'){
                res.status(400).json({
                    erro: "Conflito de dados",
                    detalhes: "O email ou a matricula informada já estão cadastrados."
                });
                return;
            }
            //se for outro erro joga para o catch original
            throw erroBanco;
        } finally {
            //libera a conexao (NAO ESWUECE )
            conexao.release();
        }

    } catch (error) {
        //trata erros no servidor
        console.error("Erro interno no servidor:", error);
        res.status(500).json({ erro: "Erro interno no servidor ao salvar o aluno." });
    }
});

app.get('/alunos', async (req, res) => {
    try{
        //pega uma conexao
        const conexao = await pool.getConnection();

        try{
            //faz os comandos sql e joga nesse array
            const [linhas] = await conexao.query(
                'select id, nome, idade, matricula, criado_em from alunos order by criado_em desc'
            );

            //devolve a lista para quem chamou a API
            res.status(200).json(linhas);
        } finally {
            conexao.release(); //libera conexao
        }
    } catch (error) {
        console.error("Erro ao buscar alunos:", error);
        res.status(500).json({erro: "Erro interno ao listar os alunos."});
    }
});

const PORT = process.env.PORT || 3333;

//inicializa o banco de dados antes de abrir o server
inicializarBanco().then(() => {
    // Adicionamos '0.0.0.0' para o Express abrir as portas para fora do container
    app.listen(Number(PORT), '0.0.0.0', () => {
        console.log(`teste 1 Servidor rodando na porta ${PORT}`);
    });
});
