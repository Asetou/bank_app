// SRS 4.1: User Interface Guidelines - Main layout with navigation and accessibility features

import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "EasyBank - Your Banking Partner",
  description: "Secure, simple, and accessible online banking for everyone",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {/* WCAG 2.1: Skip link for keyboard users */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* SRS 2.2: Header with navigation and user session info */}
        <header className="header" role="banner">
          <nav className="nav-container" aria-label="Main navigation">
            <Link href="/" className="logo" aria-label="EasyBank Home">
              EASYBANK
            </Link>
            
            <ul className="nav-links">
              <li>
                <Link href="/" className="nav-link">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/accounts" className="nav-link">
                  Accounts
                </Link>
              </li>
              <li>
                <Link href="/transactions" className="nav-link">
                  Transactions
                </Link>
              </li>
              <li>
                <Link href="/transfer" className="nav-link">
                  Transfer
                </Link>
              </li>
              <li>
                <Link href="/bill-pay" className="nav-link">
                  Bill Pay
                </Link>
              </li>
              <li>
                <Link href="/support" className="nav-link">
                  Support
                </Link>
              </li>
            </ul>

            {/* SRS 2.3: User session indicator (mock) */}
            <div className="user-info" aria-label="Current user">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="12" cy="8" r="3" />
                <path d="M4 20v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2" />
              </svg>
              <span>Panya Ou</span>
            </div>
          </nav>
        </header>

        {/* Main content area */}
        <main id="main-content" role="main">
          {children}
        </main>

        {/* Footer with support information (SRS 3.4) */}
        <footer
          style={{
            background: 'var(--paper)',
            borderTop: '1px solid var(--line)',
            padding: '24px 20px',
            textAlign: 'center',
            marginTop: '48px',
          }}
          role="contentinfo"
        >
          <p style={{ marginBottom: '8px', fontWeight: 600 }}>
            Need Help? Contact Customer Support
          </p>
          <p style={{ color: 'var(--muted)', fontSize: '14px' }}>
            Email: support@easybank.com | Phone: 1-800-XXX-XXXX
          </p>
          <p
            style={{
              marginTop: '12px',
              fontSize: '13px',
              color: 'var(--muted)',
            }}
          >
            © 2025 EasyBank · Privacy · Terms · Security
          </p>
        </footer>
      </body>
    </html>
  );
}
