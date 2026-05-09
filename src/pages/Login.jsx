import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(username, password);
      navigate('/products');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ display:'flex', justifyContent:'center', alignItems:'center', minHeight:'100vh', background:'#f5f5f5' }}>
      <form onSubmit={handleSubmit} style={{ background:'white', padding:'2rem', borderRadius:'8px', boxShadow:'0 2px 8px rgba(0,0,0,0.1)', width:'100%', maxWidth:'400px' }}>
        <h2 style={{ textAlign:'center', marginBottom:'1.5rem' }}>Вход для администратора</h2>
        {error && <p style={{ color:'#dc3545', textAlign:'center' }}>{error}</p>}
        <input type="text" placeholder="Логин" value={username} onChange={e => setUsername(e.target.value)} required style={{ width:'100%', padding:'0.75rem', marginBottom:'1rem', border:'1px solid #ddd', borderRadius:'4px' }} />
        <input type="password" placeholder="Пароль" value={password} onChange={e => setPassword(e.target.value)} required style={{ width:'100%', padding:'0.75rem', marginBottom:'1rem', border:'1px solid #ddd', borderRadius:'4px' }} />
        <button type="submit" style={{ width:'100%', padding:'0.75rem', background:'#007bff', color:'white', border:'none', borderRadius:'4px', cursor:'pointer' }}>Войти</button>
      </form>
    </div>
  );
}
