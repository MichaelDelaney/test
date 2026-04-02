import './globals.css';

export const metadata = {
  title: 'FSBO Platform - AI-Powered Home Selling',
  description: 'Sell your home without a realtor',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className="bg-blue-600 text-white p-4">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold">FSBO Platform</h1>
            <ul className="flex gap-6">
              <li><a href="/dashboard" className="hover:underline">Dashboard</a></li>
              <li><a href="/listing" className="hover:underline">Listing</a></li>
              <li><a href="/offers" className="hover:underline">Offers</a></li>
              <li><a href="/analysis" className="hover:underline">Analysis</a></li>
              <li><a href="/messages" className="hover:underline">Messages</a></li>
              <li><a href="/showings" className="hover:underline">Showings</a></li>
            </ul>
          </div>
        </nav>
        <main className="container mx-auto p-6">
          {children}
        </main>
      </body>
    </html>
  );
}
