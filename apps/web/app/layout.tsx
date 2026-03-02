import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Pythia Football Analytics',
  description: 'AI-powered football matchup analysis',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-gray-100">
        <header className="bg-gray-800 border-b border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center">
                <Link href="/" className="flex items-center space-x-2">
                  <span className="text-xl font-bold text-blue-400">Aether Labs</span>
                  <span className="text-gray-500">/</span>
                  <span className="text-lg text-gray-300">Oracle Systems</span>
                </Link>
              </div>
              <nav className="flex space-x-6">
                <Link
                  href="/pythia/football"
                  className="text-gray-300 hover:text-blue-400 transition-colors font-medium"
                >
                  Football Pythia
                </Link>
              </nav>
            </div>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
