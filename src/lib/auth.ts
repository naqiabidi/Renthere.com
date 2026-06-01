import { NextAuthOptions, DefaultSession, DefaultUser } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import bcrypt from 'bcryptjs';
import dbConnect from './db';
import User from '@/models/User';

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

        const assignedRole = user.role === 'BUSINESS' || user.rolePreference === 'business' ? 'BUSINESS' : 'CUSTOMER';
        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: assignedRole,
          verificationStatus: user.verificationStatus || (assignedRole === 'BUSINESS' ? 'Pending' : 'Approved'),
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role || 'CUSTOMER';
        token.verificationStatus = (user as any).verificationStatus || (token.role === 'BUSINESS' ? 'Pending' : 'Approved');
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = (token.role as string) || 'CUSTOMER';
        (session.user as any).verificationStatus = (token.verificationStatus as string) || (session.user.role === 'BUSINESS' ? 'Pending' : 'Approved');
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
  secret: process.env.NEXTAUTH_SECRET,
};
