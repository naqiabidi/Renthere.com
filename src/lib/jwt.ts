import { SignJWT, jwtVerify } from 'jose';
import env from './env';

const getSecretKey = () => {
  const secret = env.JWT_SECRET;
  return new TextEncoder().encode(secret);
};

export async function signToken(payload: Record<string, any>, expiry: string = env.JWT_EXPIRE): Promise<string> {
  const secretKey = getSecretKey();
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(expiry)
    .sign(secretKey);
}

export async function verifyToken(token: string): Promise<Record<string, any> | null> {
  try {
    const secretKey = getSecretKey();
    const { payload } = await jwtVerify(token, secretKey);
    return payload as Record<string, any>;
  } catch (error) {
    return null;
  }
}
