import { SignJWT, jwtVerify } from 'jose';

const getSecretKey = () => {
  const secret = process.env.JWT_SECRET || 'FallbackRentHereSecretKeyAtLeast32Chars';
  return new TextEncoder().encode(secret);
};

export async function signToken(payload: Record<string, any>, expiry: string = '7d'): Promise<string> {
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
