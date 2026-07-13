import { NextAuthOptions, DefaultSession, DefaultUser } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import bcrypt from 'bcryptjs';
import dbConnect from './mongodb';
import User from '@/models/User';
import { verifyToken } from './jwt';
import { headers } from 'next/headers';
import { getServerSession } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      role: string;
      verificationStatus?: string;
    } & DefaultSession['user'];
  }

  interface User extends DefaultUser {
    role?: string;
    verificationStatus?: string;
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || 'mock',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'mock',
    }),
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email', placeholder: 'user@example.com' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Please enter an email and password');
        }

        await dbConnect();

        const user = await User.findOne({ email: credentials.email.toLowerCase() });

        if (!user || !user.password) {
          throw new Error('No user found with this email');
        }

        const isPasswordMatch = await bcrypt.compare(credentials.password, user.password);

        if (!isPasswordMatch) {
          throw new Error('Incorrect password');
        }

        const assignedRole = user.role === 'BUSINESS' || user.role === 'business' ? 'business' : 'customer';
        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: assignedRole,
          verificationStatus: user.isVerified ? 'Approved' : 'Pending',
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role || 'customer';
        token.verificationStatus = (user as any).verificationStatus || (token.role === 'business' ? 'Pending' : 'Approved');
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = (token.role as string) || 'customer';
        (session.user as any).verificationStatus = (token.verificationStatus as string) || (session.user.role === 'business' ? 'Pending' : 'Approved');
      }
      return session;
    },
  },
  pages: {
    signIn: '/auth/login',
    error: '/auth/login',
  },
  session: {
    strategy: 'jwt',
  },
  secret: process.env.NEXTAUTH_SECRET || process.env.JWT_SECRET,
};

// Retrieve authenticated user from either custom JWT cookie or NextAuth session
export async function getAuthUser(req?: Request) {
  try {
    await dbConnect();

    // 1. Check custom JWT in cookies
    let token: string | null = null;
    if (req) {
      const cookiesHeader = req.headers.get('cookie') || '';
      const match = cookiesHeader.split(';').find((c) => c.trim().startsWith('token='));
      if (match) {
        token = match.split('=')[1];
      }
    } else {
      const headerList = await headers();
      const cookieHeader = headerList.get('cookie') || '';
      const match = cookieHeader.split(';').find((c) => c.trim().startsWith('token='));
      if (match) {
        token = match.split('=')[1];
      }
    }

    if (token) {
      const decoded = await verifyToken(token);
      if (decoded && decoded.id) {
        const user = await User.findById(decoded.id).select('-password');
        if (user) return user;
      }
    }

    // 2. Check NextAuth Session
    const session = await getServerSession(authOptions);
    if (session?.user?.email) {
      const user = await User.findOne({ email: session.user.email.toLowerCase() }).select('-password');
      if (user) return user;
    }
  } catch (error) {
    console.error('Error fetching authenticated user:', error);
  }

  return null;
}
