import './App.css';
import React, { useState } from 'react';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fullname, setFullname] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const response = await fetch('https://dummyjson.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username, 
          password
        })
      });

      if (!response.ok) {
        throw new Error('Usuário ou senha inválidos');
      }

      const data = await response.json();

      // Armazena os dados desejados
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      localStorage.setItem('firstName', data.firstName);
      localStorage.setItem('lastName', data.lastName);

      setFullname(`${data.firstName} ${data.lastName}`);
    } catch (error: unknown) {
      if (error instanceof Error) {
        setErrorMsg(error.message || 'Erro ao autenticar');
      } else {
        setErrorMsg('Erro ao autenticar');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Usuário"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Autenticando...' : 'Entrar'}
        </button>
      </form>

      {errorMsg && <p className="error">{errorMsg}</p>}
      {fullname && <p className="success">Login bem-sucedido: {fullname}</p>}
    </div>
  );
};

export default Login;
