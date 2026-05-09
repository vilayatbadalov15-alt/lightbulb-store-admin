import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { adminApi } from '../api';

const STATUSES = ['new', 'confirmed', 'shipped', 'delivered', 'cancelled'];

export default function Orders() {
  const { token, logout } = useAuth();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  const load = async () => {
    try { setOrders(await adminApi.getOrders()); } catch(e) { setError(e.message); }
  };
  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    try { await adminApi.updateOrderStatus(id, status, token); load(); } catch(e) { setError(e.message); }
  };

  const statusColor = (s) => ({ new:'#ffc107', confirmed:'#17a2b8', shipped:'#6f42c1', delivered:'#28a745', cancelled:'#dc3545' }[s] || '#6c757d');

  return (
    <div style={{ padding:'2rem', maxWidth:'1200px', margin:'0 auto' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'2rem' }}>
        <h1>Заказы</h1>
        <button onClick={logout} style={{ background:'#6c757d', color:'white', border:'none', padding:'0.5rem 1rem', borderRadius:'4px', cursor:'pointer' }}>Выйти</button>
      </div>
      {error && <p style={{ color:'#dc3545' }}>{error}</p>}
      <div style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
        {orders.map(o => (
          <div key={o.id} style={{ background:'white', border:'1px solid #ddd', borderRadius:'8px', padding:'1.5rem' }}>
            <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'1rem' }}>
              <strong>Заказ #{o.id}</strong>
              <span style={{ padding:'0.25rem 0.75rem', borderRadius:'20px', color:'white', background:statusColor(o.status), fontSize:'0.85rem' }}>{o.status}</span>
            </div>
            <p><b>Клиент:</b> {o.customer_name} ({o.customer_phone})</p>
            <p><b>Адрес:</b> {o.delivery_address}</p>
            <p><b>Сумма:</b> {o.total_amount} ₽</p>
            <div style={{ margin:'1rem 0', paddingLeft:'1rem', borderLeft:'3px solid #eee' }}>
              {o.items?.map(i => <div key={i.id} style={{ marginBottom:'0.25rem' }}>{i.product_name} × {i.quantity}</div>)}
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
              <label>Статус:</label>
              <select value={o.status} onChange={e => updateStatus(o.id, e.target.value)} style={{ padding:'0.3rem' }}>
                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
