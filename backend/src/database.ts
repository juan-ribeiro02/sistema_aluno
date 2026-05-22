import mysql from 'mysql2/promise';

const pool = mysql.createPool({ //cria um poll de conexoes usando as variaveis que o docker Compose injetou
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'sistema_alunos',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

export async function inicializarBanco() { //async pois vai fazer operacoes pesadas
    try{
        const conexao = await pool.getConnection(); //cria a conexao e await para o codigo esperar essa conexao ser aberta
        console.log('Verificando/Criando tabela');

        await conexao.query(`
            CREATE TABLE IF NOT EXISTS alunos (
                id INT AUTO_INCREMENT PRIMARY KEY,
                nome VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL UNIQUE,
                idade INT NOT NULL,
                matricula VARCHAR(50) NOT NULL UNIQUE,
                criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        conexao.release(); //fecha conexao pois se nao fechar a conexao fica presa e depois pode dar ruim quando for cadastrar
        console.log('tabela criada');
    } catch (error) {
        console.log('erro ao inicializar o bd:', error);
    }
}

export default pool;