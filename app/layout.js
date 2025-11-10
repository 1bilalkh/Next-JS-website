import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "My Simple Website",
  description: "A simple Next.js website with navigation links",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav className="navbar">
            <h2 className="logo">MyWebsite</h2>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/portfolio">Portfolio</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
        </header>

        <main>{children}</main>

        <footer className="footer">
          <p>© {new Date().getFullYear()} MyWebsite. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
