import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Admin() {
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Replace 'YourSecretAdminPasswordHere' with your real secret password!
    if (password === 'admin123') { 
      sessionStorage.setItem('isAdminAuthenticated', 'true');
      navigate('/admin');
    } else {
      alert('Access Denied: Invalid credentials.');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#0b0b0b', color: '#fff' }}>
      <form onSubmit={handleLogin} style={{ background: 'var(--panel-glass, #111)', padding: '2.5rem', borderRadius: '12px', border: '1px solid #222', width: '320px', textAlign: 'center' }}>
        <h2 style={{ fontWeight: 'normal', marginBottom: '1.5rem' }}>Curator Verification</h2>
        <input 
          type="password" 
          placeholder="Enter Passkey" 
          value={password} 
          onChange={e => setPassword(e.target.value)}
          style={{ width: '100%', padding: '0.75rem', background: '#000', border: '1px solid #333', borderRadius: '6px', color: '#fff', marginBottom: '1.5rem', boxSizing: 'border-box' }}
        />
        <button type="submit" style={{ width: '100%', padding: '0.75rem', background: '#fff', color: '#000', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Verify</button>
      </form>
    </div>
  );
}