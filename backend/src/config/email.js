const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function sendVerificationEmail(to, token) {
  const url = `${process.env.CLIENT_URL}/verify-email?token=${token}`;
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject: 'Email adresinizi doğrulayın',
    html: `
      <h2>Hoş geldiniz!</h2>
      <p>Hesabınızı doğrulamak için aşağıdaki bağlantıya tıklayın:</p>
      <a href="${url}" style="
        display:inline-block;padding:12px 24px;background:#4f46e5;
        color:#fff;border-radius:6px;text-decoration:none;font-weight:bold
      ">Email Adresimi Doğrula</a>
      <p style="color:#888;font-size:12px;margin-top:16px">
        Bu bağlantı 24 saat geçerlidir.
      </p>
    `,
  });
}

module.exports = { sendVerificationEmail };
