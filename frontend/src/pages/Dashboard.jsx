import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>Dashboard</h1>
          <button onClick={handleLogout} style={styles.logoutBtn}>Çıkış Yap</button>
        </div>

        <div style={styles.userInfo}>
          <div style={styles.avatar}>{user?.name?.[0]?.toUpperCase()}</div>
          <div>
            <p style={styles.name}>{user?.name}</p>
            <p style={styles.email}>{user?.email}</p>
            <span style={{ ...styles.badge, background: roleColor(user?.role) }}>
              {user?.role}
            </span>
          </div>
        </div>

        {user?.role === 'admin' && (
          <button
            onClick={() => navigate('/admin')}
            style={{ ...styles.btn, marginTop: 16 }}
          >
            Admin Paneline Git →
          </button>
        )}

        <div style={styles.infoBox}>
          <p>✅ JWT access token aktif</p>
          <p>✅ Refresh token otomatik yenileme</p>
          <p>✅ Role: <strong>{user?.role}</strong></p>
        </div>
      </div>
    </div>
  );
}

function roleColor(role) {
  return { admin: '#7c3aed', moderator: '#0891b2', user: '#16a34a' }[role] || '#6b7280';
}

const styles = {
  wrapper: { minHeight: '100vh', background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  card: { background: '#fff', padding: 32, borderRadius: 12, width: 440, boxShadow: '0 2px 16px rgba(0,0,0,0.08)' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  title: { margin: 0, fontSize: 22, fontWeight: 700 },
  logoutBtn: { padding: '8px 14px', background: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 600 },
  userInfo: { display: 'flex', gap: 16, alignItems: 'center', marginBottom: 16 },
  avatar: { width: 56, height: 56, borderRadius: '50%', background: '#4f46e5', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 700 },
  name: { margin: 0, fontSize: 18, fontWeight: 600 },
  email: { margin: '2px 0 6px', fontSize: 13, color: '#888' },
  badge: { fontSize: 11, color: '#fff', padding: '2px 8px', borderRadius: 12, fontWeight: 700 },
  btn: { width: '100%', padding: 12, background: '#4f46e5', color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer' },
  infoBox: { marginTop: 20, padding: 16, background: '#f0fdf4', borderRadius: 8, fontSize: 13, lineHeight: 1.8 },
};
