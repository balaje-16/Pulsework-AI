import User from "../models/User.js";
import { authCookieName } from "../lib/auth.js";
import { verifyAuthToken } from "../lib/auth.js";

function getToken(req) {
  const cookieHeader = req.get("cookie") || "";
  const sessionCookie = cookieHeader
    .split(";")
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(`${authCookieName}=`));

  if (sessionCookie) {
    return sessionCookie.slice(authCookieName.length + 1);
  }

  const authorization = req.get("authorization") || "";
  const [scheme, token] = authorization.split(" ");
  return scheme === "Bearer" ? token : undefined;
}

export async function requireAuth(req, res, next) {
  const token = getToken(req);

  if (!token) {
    return res.status(401).json({ message: "Authentication required." });
  }

  let payload;
  try {
    payload = verifyAuthToken(token);
    if (typeof payload === "string" || typeof payload.sub !== "string") {
      return res.status(401).json({ message: "Invalid or expired token." });
    }
  } catch {
    return res.status(401).json({ message: "Invalid or expired token." });
  }

  const user = await User.findById(payload.sub);
  if (!user) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }

  req.user = user;
  req.userId = user.id;
  return next();
}

export function requireRole(role) {
  return (req, res, next) => {
    if (req.user?.role !== role) {
      return res.status(403).json({ message: "You do not have permission to access this resource." });
    }
    return next();
  };
}
