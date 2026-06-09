import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getUsers } from '../api/auth';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUsers()
      .then((res) => setUsers(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>Admin Panel</h1>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => navigate('/dashboard')} style={styles.backBtn}>← Dashboard</button>
            <button onClick={handleLogout} style={styles.logoutBtn}>Çıkış</button>
          </div>
        </div>

        <div style={styles.statsRow}>
          <div style={styles.stat}>
            <span style={styles.statNum}>{users.length}</span>
            <span style={styles.statLabel}>Toplam Kullanıcı</span>
          </div>
          <div style={styles.stat}>
            <span style={styles.statNum}>{users.filter(u => u.is_verified).length}</span>
            <span style={styles.statLabel}>Doğrulanmış</span>
          </div>
          <div style={styles.stat}>
            <span style={styles.statNum}>{users.filter(u => u.role === 'admin').length}</span>
            <span style={styles.statLabel}>Admin</span>
          </div>
        </div>

        <h2 style={styles.subtitle}>Kullanıcılar</h2>
        {loading ? (
          <p>Yükleniyor...</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                {['Ad', 'Email', 'Rol', 'Doğrulandı', 'Kayıt Tarihi'].map(h => (
                  <th key={h} style={styles.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} style={styles.tr}>
                  <td style={styles.td}>{u.name}</td>
                  <td style={styles.td}>{u.email}</td>
                  <td style={styles.td}>
                    <span style={{ ...styles.badge, background: roleColor(u.role) }}>{u.role}</span>
                  </td>
                  <td style={styles.td}>{u.is_verified ? '✅' : '❌'}</td>
                  <td style={styles.td}>{new Date(u.created_at).toLocaleDateString('tr-TR')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function roleColor(role) {
  return { admin: '#7c3aed', moderator: '#0891b2', user: '#16a34a' }[role] || '#6b7280';
}

const styles = {
  wrapper: { minHeight: '100vh', background: '#f5f5f5', padding: 24 },
  container: { maxWidth: 900, margin: '0 auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  title: { margin: 0, fontSize: 24, fontWeight: 700 },
  backBtn: { padding: '8px 14px', background: '#e0e7ff', color: '#4f46e5', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 600 },
  logoutBtn: { padding: '8px 14px', background: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 600 },
  statsRow: { display: 'flex', gap: 16, marginBottom: 24 },
  stat: { flex: 1, background: '#fff', borderRadius: 10, padding: 20, textAlign: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' },
  statNum: { display: 'block', fontSize: 32, fontWeight: 700, color: '#4f46e5' },
  statLabel: { fontSize: 13, color: '#888' },
  subtitle: { fontSize: 16, fontWeight: 600, marginBottom: 12 },
  table: { width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: 10, overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' },
  th: { padding: '12px 16px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: '#888', borderBottom: '1px solid #f0f0f0', background: '#fafafa' },
  tr: { borderBottom: '1px solid #f5f5f5' },
  td: { padding: '12px 16px', fontSize: 13 },
  badge: { fontSize: 11, color: '#fff', padding: '2px 8px', borderRadius: 12, fontWeight: 700 },
};
