import { createHash, createHmac, randomBytes } from 'node:crypto';
import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { prisma } from '../config/prisma.js';
import { config } from '../config/index.js';
import {
  ConflictError,
  NotFoundError,
  UnauthorizedError,
  ValidationError,
} from '../middleware/errorHandler.js';

const REFRESH_COOKIE = 'refreshToken';

const publicUserSelect = {
  id: true,
  name: true,
  email: true,
  avatar: true,
  role: true,
  systemRole: true,
  color: true,
  createdAt: true,
  updatedAt: true,
} as const;

function base64Url(value: string): string {
  return Buffer.from(value).toString('base64url');
}

function signAccessToken(userId: string): string {
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = base64Url(JSON.stringify({
    sub: userId,
    iat: now,
    exp: now + config.accessTokenTtlSeconds,
  }));
  const signature = createHmac('sha256', config.jwtSecret)
    .update(`${header}.${payload}`)
    .digest('base64url');

  return `${header}.${payload}.${signature}`;
}

function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

function readCookie(req: Request, name: string): string | undefined {
  const prefix = `${name}=`;
  const cookie = req.headers.cookie
    ?.split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(prefix));

  if (!cookie) return undefined;

  try {
    return decodeURIComponent(cookie.slice(prefix.length));
  } catch {
    return undefined;
  }
}

function setRefreshCookie(res: Response, token: string): void {
  res.cookie(REFRESH_COOKIE, token, {
    httpOnly: true,
    secure: config.nodeEnv === 'production',
    sameSite: 'lax',
    path: '/api/auth',
    maxAge: config.refreshTokenTtlDays * 24 * 60 * 60 * 1000,
  });
}

function clearRefreshCookie(res: Response): void {
  res.clearCookie(REFRESH_COOKIE, {
    httpOnly: true,
    secure: config.nodeEnv === 'production',
    sameSite: 'lax',
    path: '/api/auth',
  });
}

async function createRefreshToken(userId: string) {
  const token = randomBytes(48).toString('base64url');
  const record = await prisma.refreshToken.create({
    data: {
      tokenHash: hashToken(token),
      userId,
      expiresAt: new Date(
        Date.now() + config.refreshTokenTtlDays * 24 * 60 * 60 * 1000
      ),
    },
  });

  return { token, record };
}

function sendAuthResponse(
  res: Response,
  user: Record<string, unknown>,
  message: string
): void {
  res.json({
    success: true,
    message,
    accessToken: signAccessToken(String(user.id)),
    user,
  });
}

/**
 * POST /api/auth/login
 */
export async function login(req: Request, res: Response): Promise<void> {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');

  if (!email || !password) {
    throw new ValidationError('Email and password are required');
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new UnauthorizedError('Invalid email or password');
  }

  const { token } = await createRefreshToken(user.id);
  setRefreshCookie(res, token);

  const publicUser: Partial<typeof user> = { ...user };
  delete publicUser.password;
  sendAuthResponse(res, publicUser, 'Login successful');
}

/**
 * POST /api/auth/register
 */
export async function register(req: Request, res: Response): Promise<void> {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  const confirmPassword = String(req.body.confirmPassword || '');

  if (!name || !email || !password) {
    throw new ValidationError('Name, email and password are required');
  }
  if (password.length < 8) {
    throw new ValidationError('Password must be at least 8 characters');
  }
  if (password !== confirmPassword) {
    throw new ValidationError('Password confirmation does not match');
  }
  if (await prisma.user.findUnique({ where: { email } })) {
    throw new ConflictError('User with this email already exists');
  }

  const initials = name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: await bcrypt.hash(password, 12),
      avatar: initials || 'U',
      role: 'Team Member',
      systemRole: 'USER',
      color: '#0052CC',
    },
    select: publicUserSelect,
  });

  res.status(201).json({
    success: true,
    message: 'Registration successful',
    user,
  });
}

/**
 * POST /api/auth/bootstrap-admin
 * Promotes the first registered user only. Disabled after an admin exists.
 */
export async function bootstrapAdmin(req: Request, res: Response): Promise<void> {
  const secret = String(req.headers["x-bootstrap-secret"] || "");
  const email = String(req.body.email || "").trim().toLowerCase();
  if (!config.adminBootstrapSecret || secret !== config.adminBootstrapSecret) {
    throw new UnauthorizedError("Invalid bootstrap credentials");
  }
  if (!email) throw new ValidationError("Email is required");
  if (await prisma.user.count({ where: { systemRole: "SYSTEM_ADMIN" } })) {
    throw new ConflictError("A system administrator already exists");
  }
  const existing = await prisma.user.findUnique({ where: { email } });
  if (!existing) throw new NotFoundError("User", email);
  const user = await prisma.user.update({
    where: { id: existing.id },
    data: { systemRole: "SYSTEM_ADMIN" },
    select: publicUserSelect,
  });
  res.json({ success: true, message: "System administrator created", data: user });
}

/**
 * POST /api/auth/refresh
 * Rotates the refresh token and invalidates the previous token.
 */
export async function refresh(req: Request, res: Response): Promise<void> {
  const rawToken = readCookie(req, REFRESH_COOKIE);
  if (!rawToken) {
    // Session restoration runs on every app startup. A missing cookie there
    // means the visitor is anonymous, not that an authenticated request failed.
    if (req.query.optional === 'true') {
      res.status(204).send();
      return;
    }
    throw new UnauthorizedError('Refresh token is missing');
  }

  const tokenHash = hashToken(rawToken);
  const storedToken = await prisma.refreshToken.findUnique({
    where: { tokenHash },
    include: { user: { select: publicUserSelect } },
  });

  if (!storedToken) {
    clearRefreshCookie(res);
    throw new UnauthorizedError('Refresh token is invalid');
  }

  if (storedToken.revokedAt) {
    await prisma.refreshToken.updateMany({
      where: { userId: storedToken.userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    clearRefreshCookie(res);
    throw new UnauthorizedError('Refresh token reuse detected');
  }

  if (storedToken.expiresAt <= new Date()) {
    await prisma.refreshToken.update({
      where: { id: storedToken.id },
      data: { revokedAt: new Date() },
    });
    clearRefreshCookie(res);
    throw new UnauthorizedError('Refresh token has expired');
  }

  const nextToken = randomBytes(48).toString('base64url');
  const nextHash = hashToken(nextToken);
  const nextExpiresAt = new Date(
    Date.now() + config.refreshTokenTtlDays * 24 * 60 * 60 * 1000
  );

  await prisma.$transaction(async (tx) => {
    const replacement = await tx.refreshToken.create({
      data: {
        tokenHash: nextHash,
        userId: storedToken.userId,
        expiresAt: nextExpiresAt,
      },
    });
    await tx.refreshToken.update({
      where: { id: storedToken.id },
      data: {
        revokedAt: new Date(),
        replacedByTokenId: replacement.id,
      },
    });
  });

  setRefreshCookie(res, nextToken);
  sendAuthResponse(res, storedToken.user, 'Token refreshed');
}

/**
 * POST /api/auth/logout
 */
export async function logout(req: Request, res: Response): Promise<void> {
  const rawToken = readCookie(req, REFRESH_COOKIE);

  if (rawToken) {
    const tokenHash = hashToken(rawToken);
    await prisma.refreshToken.updateMany({
      where: { tokenHash, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }

  clearRefreshCookie(res);
  res.json({ success: true, message: 'Logout successful' });
}

/**
 * GET /api/auth/users
 */
export async function getAllUsers(_req: Request, res: Response): Promise<void> {
  const users = await prisma.user.findMany({
    select: publicUserSelect,
    orderBy: { name: 'asc' },
  });
  res.json({ success: true, data: users });
}

/**
 * GET /api/auth/users/:id
 */
export async function getUserById(req: Request, res: Response): Promise<void> {
  const user = await prisma.user.findUnique({
    where: { id: req.params.id },
    select: publicUserSelect,
  });
  if (!user) throw new NotFoundError('User', req.params.id);
  res.json({ success: true, data: user });
}

/**
 * POST /api/auth/users
 */
export async function createUser(req: Request, res: Response): Promise<void> {
  const { name, email, avatar, role, color } = req.body;
  if (!name || !email) throw new ValidationError('Name and email are required');

  const normalizedEmail = String(email).trim().toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });
  if (existing) throw new ConflictError('User with this email already exists');

  const user = await prisma.user.create({
    data: {
      name,
      email: normalizedEmail,
      avatar: avatar || name.split(' ').map((word: string) => word[0]).join('').toUpperCase().slice(0, 2),
      role: role || 'Team Member',
      color: color || '#0052CC',
      password: await bcrypt.hash('default', 12),
    },
    select: publicUserSelect,
  });
  res.status(201).json({ success: true, data: user });
}

/**
 * PUT /api/auth/users/:id
 */
export async function updateUser(req: Request, res: Response): Promise<void> {
  const { name, email, avatar, role, color } = req.body;
  const existing = await prisma.user.findUnique({ where: { id: req.params.id } });
  if (!existing) throw new NotFoundError('User', req.params.id);

  const user = await prisma.user.update({
    where: { id: req.params.id },
    data: { name, email: email?.trim().toLowerCase(), avatar, role, color },
    select: publicUserSelect,
  });
  res.json({ success: true, data: user });
}

export async function updateUserSystemRole(req: Request, res: Response): Promise<void> {
  const systemRole = String(req.body.systemRole || "");
  if (!["USER", "SYSTEM_ADMIN"].includes(systemRole)) {
    throw new ValidationError("A valid system role is required");
  }
  const existing = await prisma.user.findUnique({ where: { id: req.params.id } });
  if (!existing) throw new NotFoundError("User", req.params.id);
  if (
    existing.systemRole === "SYSTEM_ADMIN" &&
    systemRole === "USER" &&
    (await prisma.user.count({ where: { systemRole: "SYSTEM_ADMIN" } })) <= 1
  ) {
    throw new ValidationError("The last system administrator cannot be demoted");
  }
  const user = await prisma.user.update({
    where: { id: existing.id },
    data: { systemRole },
    select: publicUserSelect,
  });
  res.json({ success: true, data: user });
}

/**
 * DELETE /api/auth/users/:id
 */
export async function deleteUser(req: Request, res: Response): Promise<void> {
  const existing = await prisma.user.findUnique({ where: { id: req.params.id } });
  if (!existing) throw new NotFoundError('User', req.params.id);

  await prisma.user.delete({ where: { id: req.params.id } });
  res.json({ success: true, message: 'User deleted' });
}
