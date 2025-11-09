// SRS 2.2 & 3.1: Dashboard - Account Management, Transaction History Overview
// Usability Testing Scenario 1: First-Time Account Setup and Navigation

import Link from "next/link";
import { mockAccounts } from "../lib/mock/accounts";
import { mockTransactions } from "../lib/mock/transactions";
import { mockUser } from "../lib/mock/user";

export default function DashboardPage() {
  // Get user's accounts
  const userAccounts = mockAccounts.filter((acc) =>
    mockUser.accountIds.includes(acc.id)
  );

  // Get recent transactions (last 5)
  const recentTransactions = mockTransactions.slice(0, 5);

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="container">
      {/* Welcome message */}
      <h1 className="page-title">Welcome back, {mockUser.name}!</h1>

      {/* Account Cards - SRS 3.1: View Account Balances */}
      <section aria-labelledby="accounts-heading">
        <h2 id="accounts-heading" className="sr-only">
          Your Accounts
        </h2>
        <div className="grid grid-3 mb-3">
          {userAccounts.map((account) => (
            <article key={account.id} className="card">
              <div className="card-header">
                <div>
                  <h3 className="card-title">
                    {account.nickname || `${account.type} Account`}
                  </h3>
                  <p className="text-small text-muted">
                    ****{account.lastFourDigits}
                  </p>
                </div>
              </div>
              <div
                style={{
                  fontSize: "24px",
                  fontWeight: 800,
                  marginBottom: "12px",
                }}
              >
                {formatCurrency(account.balance)}
              </div>
              <Link href={`/accounts/${account.id}`} className="btn btn-ghost">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M3 12s4-7 9-7 9 7 9 7-4 7-9 7-9-7-9-7z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                View Details
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Recent Transactions - SRS 3.1: Transaction History */}
      <section className="card mb-3" aria-labelledby="transactions-heading">
        <div className="card-header">
          <h2 id="transactions-heading" className="card-title">
            Recent Transaction History
          </h2>
          <Link href="/transactions" className="btn btn-secondary">
            View All
          </Link>
        </div>
        
        <div className="table-container">
          <table role="grid">
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Description</th>
                <th scope="col">Category</th>
                <th scope="col" style={{ textAlign: "right" }}>
                  Amount
                </th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((txn) => (
                <tr key={txn.id}>
                  <td>{formatDate(txn.date)}</td>
                  <td>{txn.description}</td>
                  <td>
                    <span className="text-small text-muted">{txn.category}</span>
                  </td>
                  <td
                    style={{
                      textAlign: "right",
                      fontWeight: 600,
                      color: txn.amount > 0 ? "var(--success)" : "var(--ink)",
                    }}
                  >
                    {formatCurrency(txn.amount)}
                  </td>
                  <td>
                    <span
                      style={{
                        padding: "4px 8px",
                        borderRadius: "6px",
                        fontSize: "12px",
                        fontWeight: 600,
                        background:
                          txn.status === "completed"
                            ? "var(--success-bg)"
                            : "var(--warning-bg)",
                        color:
                          txn.status === "completed"
                            ? "var(--success)"
                            : "var(--warning)",
                      }}
                    >
                      {txn.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Quick Actions - SRS 3.2 & 3.3: Transfer Funds, Bill Payments */}
      <section aria-labelledby="quick-actions-heading">
        <h2 id="quick-actions-heading" className="card-title mb-2">
          Quick Actions
        </h2>
        <div className="grid grid-2">
          <Link href="/transfer" className="card" style={{ textDecoration: "none", color: "inherit" }}>
            <div style={{ textAlign: "center", padding: "20px 10px" }}>
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
                style={{ margin: "0 auto 12px" }}
                aria-hidden="true"
              >
                <path d="M12 3v18M5 10l7-7 7 7" />
              </svg>
              <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>
                Transfer Funds
              </h3>
              <p className="text-small text-muted">
                Between your accounts or to others
              </p>
            </div>
          </Link>

          <Link href="/bill-pay" className="card" style={{ textDecoration: "none", color: "inherit" }}>
            <div style={{ textAlign: "center", padding: "20px 10px" }}>
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
                style={{ margin: "0 auto 12px" }}
                aria-hidden="true"
              >
                <path d="M6 3h12v4H6z" />
                <path d="M4 7h16v14H4z" />
              </svg>
              <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>
                Pay Bills
              </h3>
              <p className="text-small text-muted">
                To registered payees
              </p>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
