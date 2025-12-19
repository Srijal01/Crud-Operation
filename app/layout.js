import './globals.css';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  charset: 'utf-8',
};

export const metadata = {
  title: 'User Management - CRUD App',
  description: 'A modern CRUD application for managing users',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
          {children}
        </div>
      </body>
    </html>
  );
}
