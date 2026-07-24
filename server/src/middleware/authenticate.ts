import { createHmac, timingSafeEqual } from "node:crypto";
import type { NextFunction, Request, Response } from "express";

import { config } from "../config/index.js";
import { prisma } from "../config/prisma.js";
import { UnauthorizedError } from "./errorHandler.js";
import type { SystemRole } from "../types/authorization.js";

interface AccessTokenPayload {
  sub: string;
  exp: number;
}

const decodeAccessToken = (token: string): AccessTokenPayload => {
  const [header, payload, signature] = token.split(".");
  if (!header || !payload || !signature) {
    throw new UnauthorizedError("Access token is invalid");
  }

  const expected = createHmac("sha256", config.jwtSecret)
    .update(`${header}.${payload}`)
    .digest();
  const received = Buffer.from(signature, "base64url");
  if (
    received.length !== expected.length ||
    !timingSafeEqual(received, expected)
  ) {
    throw new UnauthorizedError("Access token is invalid");
  }

  let decoded: AccessTokenPayload;
  try {
    decoded = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as AccessTokenPayload;
  } catch {
    throw new UnauthorizedError("Access token is invalid");
  }

  if (!decoded.sub || decoded.exp <= Math.floor(Date.now() / 1000)) {
    throw new UnauthorizedError("Access token has expired");
  }
  return decoded;
};

export const authenticate = async (
  req: Request,
  _res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const [scheme, token] = req.headers.authorization?.split(" ") ?? [];
    if (scheme !== "Bearer" || !token) throw new UnauthorizedError();

    const payload = decodeAccessToken(token);
    const user = await prisma.user.findUnique({
      where: { id: payload.sub },
      select: { id: true, systemRole: true },
    });
    if (!user) throw new UnauthorizedError("User no longer exists");

    req.auth = {
      id: user.id,
      systemRole: user.systemRole as SystemRole,
    };
    next();
  } catch (error) {
    next(error);
  }
};
