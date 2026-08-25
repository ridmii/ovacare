const express = require('express');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const User = require('../models/User');

const router = express.Router();
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const JWT_SECRET = process.env.JWT_SECRET || 'ovacare-dev-secret-change-in-production';
const JWT_EXPIRES = '7d';

function signToken(userId) {
  return jwt.sign({ id: userId }, JWT_SECRET, { expiresIn: JWT_EXPIRES });
}

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password, agreedToTerms } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email and password are required.' });
    }
    if (!agreedToTerms) {
      return res.status(400).json({ error: 'You must agree to the terms and privacy policy.' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const user = await User.create({ name, email, password, agreedToTerms, provider: 'local' });
    const token = signToken(user._id);

    res.status(201).json({ token, user });
  } catch (err) {
    console.error('[auth/signup]', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const user = await User.findOne({ email });
    if (!user || user.provider === 'google') {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = signToken(user._id);
    res.json({ token, user });
  } catch (err) {
    console.error('[auth/login]', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/auth/google  — verify Google ID token from frontend
router.post('/google', async (req, res) => {
  try {
    const { credential } = req.body;
    if (!credential) {
      return res.status(400).json({ error: 'Google credential token is required.' });
    }

    // Verify the Google token
    let payload;
    try {
      const ticket = await client.verifyIdToken({
        idToken: credential,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
      payload = ticket.getPayload();
    } catch (verifyErr) {
      return res.status(401).json({ error: 'Invalid Google token.' });
    }

    const { sub: googleId, email, name, picture } = payload;

    // Find or create the user
    let user = await User.findOne({ $or: [{ googleId }, { email }] });

    if (!user) {
      // New user via Google
      user = await User.create({
        name,
        email,
        googleId,
        avatar: picture,
        provider: 'google',
        agreedToTerms: true,
      });
    } else if (!user.googleId) {
      // Existing local user — link Google account
      user.googleId = googleId;
      user.provider = 'google';
      if (!user.avatar) user.avatar = picture;
      await user.save();
    }

    const token = signToken(user._id);
    res.json({ token, user });
  } catch (err) {
    console.error('[auth/google]', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/auth/google-access-token — for implicit flow (access_token from @react-oauth/google)
router.post('/google-access-token', async (req, res) => {
  try {
    const { access_token, name, email, sub: googleId, picture } = req.body;
    if (!email || !googleId) {
      return res.status(400).json({ error: 'Google user info is required.' });
    }

    // Find or create user
    let user = await User.findOne({ $or: [{ googleId }, { email }] });

    if (!user) {
      user = await User.create({
        name,
        email,
        googleId,
        avatar: picture,
        provider: 'google',
        agreedToTerms: true,
      });
    } else if (!user.googleId) {
      user.googleId = googleId;
      user.provider = 'google';
      if (!user.avatar) user.avatar = picture;
      await user.save();
    }

    const token = signToken(user._id);
    res.json({ token, user });
  } catch (err) {
    console.error('[auth/google-access-token]', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/auth/me — verify token and return user
router.get('/me', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const token = authHeader.slice(7);
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ user });
  } catch (err) {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
});

// POST /api/auth/forgot-password — send a password reset link/token
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ error: 'Email is required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });

    // Always return success to avoid user-enumeration
    if (!user || user.provider === 'google') {
      return res.json({ message: 'If that email is registered, a reset link has been sent.' });
    }

    // Generate a secure random token
    const crypto = require('crypto');
    const token = crypto.randomBytes(32).toString('hex');
    const expires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    user.resetPasswordToken = token;
    user.resetPasswordExpires = expires;
    await user.save();

    // Build reset URL — frontend handles /reset-password?token=...
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    const resetUrl = `${frontendUrl}/reset-password?token=${token}&email=${encodeURIComponent(email)}`;

    // Try to send via the existing email service
    try {
      const { send_email } = require('../services/email_service');
      // email_service is Python — use the HTTP endpoint instead
    } catch (_) {}

    // Use nodemailer if available, otherwise save to DB
    let emailSent = false;
    const smtpHost = process.env.SMTP_HOST || '';
    const smtpUser = process.env.SMTP_USER || '';
    const smtpPass = (process.env.SMTP_PASSWORD || '').replace(/\s/g, '');
    const smtpPort = parseInt(process.env.SMTP_PORT || '587', 10);
    const fromAddr = process.env.SMTP_FROM || smtpUser;

    if (smtpHost && smtpUser && smtpPass) {
      try {
        const nodemailer = require('nodemailer');
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          auth: { user: smtpUser, pass: smtpPass },
        });
        await transporter.sendMail({
          from: `"OvaCare" <${fromAddr}>`,
          to: email,
          subject: 'Reset your OvaCare password',
          text: `You requested a password reset. Click the link below (valid for 1 hour):\n\n${resetUrl}\n\nIf you didn't request this, ignore this email.`,
          html: `
            <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#333">
              <h2 style="color:#6e56cf">Reset your OvaCare password</h2>
              <p>You requested a password reset. Click the button below (valid for <strong>1 hour</strong>):</p>
              <a href="${resetUrl}" style="display:inline-block;padding:12px 24px;background:#6e56cf;color:#fff;text-decoration:none;border-radius:8px;font-weight:600;margin:16px 0">
                Reset Password
              </a>
              <p style="color:#888;font-size:13px">If you didn't request this, you can safely ignore this email.</p>
              <p style="color:#aaa;font-size:12px">Link: ${resetUrl}</p>
            </div>`,
        });
        emailSent = true;
      } catch (mailErr) {
        console.error('[auth/forgot-password] SMTP error:', mailErr.message);
      }
    }

    // Log reset token in development when email not sent
    if (!emailSent) {
      console.log(`[auth/forgot-password] Reset token for ${email}: ${token}`);
      console.log(`[auth/forgot-password] Reset URL: ${resetUrl}`);
    }

    return res.json({
      message: 'If that email is registered, a reset link has been sent.',
      // In dev (no SMTP), expose the link directly so it can be used
      ...(!emailSent && process.env.NODE_ENV !== 'production'
        ? { devResetUrl: resetUrl }
        : {}),
    });
  } catch (err) {
    console.error('[auth/forgot-password]', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/auth/reset-password — verify token and update password
router.post('/reset-password', async (req, res) => {
  try {
    const { email, token, newPassword } = req.body;
    if (!email || !token || !newPassword) {
      return res.status(400).json({ error: 'Email, token, and new password are required.' });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim(),
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: new Date() },
    });

    if (!user) {
      return res.status(400).json({ error: 'Reset link is invalid or has expired.' });
    }

    user.password = newPassword; // pre-save hook will hash it
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;
    await user.save();

    res.json({ message: 'Password updated successfully. You can now log in.' });
  } catch (err) {
    console.error('[auth/reset-password]', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
