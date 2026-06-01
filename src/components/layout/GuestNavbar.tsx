'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/common/button';

export default function GuestNavbar() {
  return (
    <div className="flex items-center gap-3 shrink-0">
      
      {/* Login Ghost Button */}
      <Link href="/auth/login">
        <Button variant="ghost" size="sm" className="font-bold cursor-pointer active:scale-95">
          Login
        </Button>
      </Link>

      {/* Sign Up Solid Button */}
      <Link href="/auth/register">
        <Button variant="primary" size="sm" className="font-bold shadow-md shadow-blue-500/10 cursor-pointer active:scale-95">
          Sign Up
        </Button>
      </Link>

    </div>
  );
}
