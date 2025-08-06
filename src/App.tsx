import { useState } from 'react';
import { Administrador } from './models/Administrador';

function App() {
  const [mensagem, setMensagem] = useState('');

  const admin = new Administrador('coutan', 'coutan@email.com');

  const autenticarAdmin = () => {
    const senha = prompt('Digite a senha:');
    const codigo = prompt('Digite o código de segurança:');

    if (senha && codigo && admin.autenticarComCodigo(senha, codigo)) {
      setMensagem(`Bem-vindo(a), ${admin.getNome()}!`);
    } else {
      setMensagem('Autenticação falhou!');
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Admin App</h1>
      <button onClick={autenticarAdmin}>Autenticar Administrador</button>
      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}

export default App;
