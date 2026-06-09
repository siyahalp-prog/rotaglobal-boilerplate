const pool = require('../config/db');

const User = {
  async findByEmail(email) {
    const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return rows[0] || null;
  },

  async findById(id) {
    const { rows } = await pool.query(
      'SELECT id, email, name, role, is_verified, created_at FROM users WHERE id = $1',
      [id]
    );
    return rows[0] || null;
  },

  async create({ email, passwordHash, name, verifyToken }) {
    const { rows } = await pool.query(
      `INSERT INTO users (email, password_hash, name, verify_token)
       VALUES ($1, $2, $3, $4) RETURNING id, email, name, role, is_verified`,
      [email, passwordHash, name, verifyToken]
    );
    return rows[0];
  },

  async verify(token) {
    const { rows } = await pool.query(
      `UPDATE users SET is_verified = TRUE, verify_token = NULL
       WHERE verify_token = $1 RETURNING id, email, name, role`,
      [token]
    );
    return rows[0] || null;
  },

  async saveRefreshToken({ userId, tokenHash, expiresAt }) {
    await pool.query(
      'INSERT INTO refresh_tokens (user_id, token_hash, expires_at) VALUES ($1, $2, $3)',
      [userId, tokenHash, expiresAt]
    );
  },

  async findRefreshToken(tokenHash) {
    const { rows } = await pool.query(
      `SELECT rt.*, u.id as uid, u.email, u.name, u.role, u.is_verified
       FROM refresh_tokens rt
       JOIN users u ON u.id = rt.user_id
       WHERE rt.token_hash = $1 AND rt.expires_at > NOW()`,
      [tokenHash]
    );
    return rows[0] || null;
  },

  async deleteRefreshToken(tokenHash) {
    await pool.query('DELETE FROM refresh_tokens WHERE token_hash = $1', [tokenHash]);
  },

  async deleteAllRefreshTokens(userId) {
    await pool.query('DELETE FROM refresh_tokens WHERE user_id = $1', [userId]);
  },
};

module.exports = User;
