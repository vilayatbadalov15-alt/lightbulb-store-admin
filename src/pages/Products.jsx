import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { adminApi } from '../api';

export default function Products() {
  const { token, logout } = useAuth();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', stock: '', description: '' });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const load = async () => {
    try { setProducts(await adminApi.getProducts()); } catch(e) { setError(e.message); }
  };
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = { ...form, price: parseFloat(form.price), stock: parseInt(form.stock) };
      if (editingId) await adminApi.updateProduct(editingId, data, token);
      else await adminApi.createProduct(data, token);
      setForm({ name: '', price: '', stock: '', description: '' });
      setEditingId(null);
      load();
    } catch(e) { setError(e.message); }
  };

  return (
    <div style={{ padding:'2rem', maxWidth:'1200px', margin:'0 auto' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'2rem' }}>
        <h1>Товары</h1>
        <button onClick={logout} style={{ background:'#6c757d', color:'white', border:'none', padding:'0.5rem 1rem', borderRadius:'4px', cursor:'pointer' }}>Выйти</button>
      </div>
      <form onSubmit={handleSubmit} style={{ display:'flex', gap:'0.5rem', flexWrap:'wrap', marginBottom:'2rem', background:'#f8f9fa', padding:'1rem', borderRadius:'8px' }}>
        <input placeholder="Название" value={form.name} onChange={e => setForm({...form, name:e.target.value})} required style={{ padding:'0.5rem', border:'1px solid #ddd', borderRadius:'4px' }} />
        <input type="number" step="0.01" placeholder="Цена" value={form.price} onChange={e => setForm({...form, price:e.target.value})} required style={{ padding:'0.5rem', border:'1px solid #ddd', borderRadius:'4px' }} />
        <input type="number" placeholder="Остаток" value={form.stock} onChange={e => setForm({...form, stock:e.target.value})} required style={{ padding:'0.5rem', border:'1px solid #ddd', borderRadius:'4px' }} />
        <input placeholder="Описание" value={form.description} onChange={e => setForm({...form, description:e.target.value})} style={{ padding:'0.5rem', border:'1px solid #ddd', borderRadius:'4px' }} />
        <button type="submit" style={{ padding:'0.5rem 1rem', background:'#007bff', color:'white', border:'none', borderRadius:'4px', cursor:'pointer' }}>{editingId ? 'Обновить' : 'Создать'}</button>
        {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ name:'', price:'', stock:'', description:'' }); }} style={{ padding:'0.5rem 1rem', background:'#6c757d', color:'white', border:'none', borderRadius:'4px', cursor:'pointer' }}>Отмена</button>}
      </form>
      {error && <p style={{ color:'#dc3545' }}>{error}</p>}
      <table style={{ width:'100%', borderCollapse:'collapse', background:'white' }}>
        <thead><tr style={{ background:'#f8f9fa' }}><th style={{ padding:'1rem', textAlign:'left' }}>ID</th><th style={{ padding:'1rem', textAlign:'left' }}>Название</th><th style={{ padding:'1rem', textAlign:'left' }}>Цена</th><th style={{ padding:'1rem', textAlign:'left' }}>Остаток</th><th style={{ padding:'1rem', textAlign:'left' }}>Действия</th></tr></thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id} style={{ borderBottom:'1px solid #eee' }}>
              <td style={{ padding:'1rem' }}>{p.id}</td>
              <td style={{ padding:'1rem' }}>{p.name}</td>
              <td style={{ padding:'1rem' }}>{p.price} ₽</td>
              <td style={{ padding:'1rem' }}>{p.stock}</td>
              <td style={{ padding:'1rem' }}>
                <button onClick={() => { setEditingId(p.id); setForm({ name:p.name, price:p.price, stock:p.stock, description:p.description||'' }); }} style={{ marginRight:'0.5rem', cursor:'pointer' }}>✏️</button>
                <button onClick={async () => { if(window.confirm('Удалить?')) { try { await adminApi.deleteProduct(p.id, token); load(); } catch(e){ setError(e.message); } } }} style={{ cursor:'pointer' }}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
