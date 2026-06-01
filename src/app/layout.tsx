import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/layout/theme-provider';
import { Providers } from '@/components/layout/providers';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import WishlistDrawer from '@/components/wishlist/WishlistDrawer';
import { Toaster } from 'sonner';

export const metadata: Metadata = {
  title: 'Renting.com | Peer-to-Peer Appliance Rental Marketplace',
  description: 'Rent household appliances near you from verified owners or list your own unused equipment to earn passive income.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100 transition-colors duration-250">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Providers>
            <Navbar />
            <div className="flex-1 flex flex-col">{children}</div>
            <Footer />
            <WishlistDrawer />
            <Toaster richColors closeButton position="top-right" />
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
