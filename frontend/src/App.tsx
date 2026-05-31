import React, { useState, useEffect } from "react";

function App() {
  //criar as caixas de memoria para cada campo
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [idade, setIdade] = useState('');
  const [matricula, setMatricula] = useState('');

  //funcao que vai ser usada quando o usuario clicar no botao Cadastrar
  const lidarComEnvio = async (event: React.FormEvent) => {
    event.preventDefault(); //evita que a pagina regarregue ao enviar o form

    const dadosDoAluno = {
      nome,
      email,
      idade: Number(idade),
      matricula
    };

    try{
      //fazer a requisicao http post para a rota do nosso backend no docker
      const resposta = await fetch('http://127.0.0.1:3333/alunos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json' //avisa o backend que estamos enviando o JSON
        },
        body: JSON.stringify(dadosDoAluno) //transforma o objeto do react em texto JSON
      });

      const resultado = await resposta.json();
      
      if(resposta.ok){  //se o back aceitar e devolver 200 ou 201
        alert('Aluno cadastrado com sucesso no Backend');

        setNome('');  //limpa os campos
        setEmail('');
        setIdade('');
        setMatricula('');
      } else {
        //se o zod rejeitar os dados e devolver status 400
        alert(`Erro de validação: ${resultado.erro || 'Dados inválidos'}`);
        console.log('Erros do Zod:', resultado.detalhes);
      }
    } catch(erro) {
      //se o back estiver desligado ou o docker cair
      alert('Não foi possível conectar ao servidor. O docker está ligado?');
      console.error('Erro de conexão:', erro);
    }
  };

return (
    <div style={{ maxWidth: '400px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Cadastro de Aluno</h1>

      <form onSubmit={lidarComEnvio} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        {/* Campo: Nome */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <label>Nome do Aluno:</label>
          <input 
            type="text" 
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex: Juan Felipe"
            style={{ padding: '8px', fontSize: '16px' }}
          />
        </div>

        {/* Campo: E-mail */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <label>E-mail:</label>
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Ex: juan@email.com"
            style={{ padding: '8px', fontSize: '16px' }}
          />
        </div>

        {/* Campo: Idade */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <label>Idade:</label>
          <input 
            type="number" 
            value={idade}
            onChange={(e) => setIdade(e.target.value)}
            placeholder="Ex: 21"
            style={{ padding: '8px', fontSize: '16px' }}
          />
        </div>

        {/* Campo: Matrícula */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <label>Matrícula:</label>
          <input 
            type="text" 
            value={matricula}
            onChange={(e) => setMatricula(e.target.value)}
            placeholder="Ex: 2026-12345"
            style={{ padding: '8px', fontSize: '16px' }}
          />
        </div>

        {/* Botão de Envio */}
        <button type="submit" style={{ padding: '10px', fontSize: '16px', backgroundColor: '#106cae', color: 'white', border: 'none', cursor: 'pointer' }}>
          Cadastrar Aluno
        </button>

      </form>
    </div>
  );
}

export default App
