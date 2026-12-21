/**
 * services/auth.service.js - business logic for registration and login.
 * Controllers stay thin; all rules live in services.
 */
const crypto = require('crypto');
const bcrypt = require('bcrypt');
const prisma = require('../config/prisma');
const ApiError = require('../utils/ApiError');
const { signToken } = require('../utils/jwt');
const { adminRegistrationCode } = require('../config/env');

const SALT_ROUNDS = 12;
// Used to keep login timing similar when the email does not exist.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 10);

const publicUserSelect = { id: true, fullName: true, email: true, role: true, createdAt: true };

// Compares two strings without leaking timing information.
const safeEqual = (a, b) => {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  return bufA.length === bufB.length && crypto.timingSafeEqual(bufA, bufB);
};

const register = async ({ fullName, email, password, role, adminCode }) => {
  // Anyone can become a MEMBER. ADMIN needs the secret manager code from .env
  if (role === 'ADMIN') {
    if (!adminRegistrationCode) {
      throw new ApiError(403, 'Admin registration is disabled.');
    }
    if (!adminCode || !safeEqual(adminCode, adminRegistrationCode)) {
      throw new ApiError(403, 'Invalid manager registration code.');
    }
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw new ApiError(409, 'An account with this email already exists.');

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await prisma.user.create({
    data: { fullName, email, passwordHash, role },
    select: publicUserSelect,
  });

  return { user, token: signToken(user) };
};

const login = async ({ email, password }) => {
  const user = await prisma.user.findUnique({ where: { email } });

  // Same message for "no user" and "wrong password" so attackers cannot discover emails.
  const passwordOk = await bcrypt.compare(password, user ? user.passwordHash : DUMMY_HASH);
  if (!user || !passwordOk) throw new ApiError(401, 'Invalid email or password.');

  const { passwordHash, updatedAt, ...safeUser } = user; // eslint-disable-line no-unused-vars
  return { user: safeUser, token: signToken(user) };
};

module.exports = { register, login };
