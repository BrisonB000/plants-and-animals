import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>

        {/* TOP MENU */}
        <nav className="p-4 bg-green-600 text-white flex gap-6">
          <Link href="/">Home</Link>
          <Link href="/plants">Plants</Link>
          <Link href="/animals">Animals</Link>
        </nav>

        {/* PAGE CONTENT */}
        {children}

      </body>
    </html>
  );
}