// SRS 3.1: Account Management - View all accounts with balances and details

'use client';

import Link from "next/link";
import { mockAccounts } from "../../lib/mock/accounts";
import { mockUser } from "../../lib/mock/user";

export default function AccountsPage() {
  const userAccounts = mockAccounts.filter((acc) =>
    mockUser.accountIds.includes(acc.id)
  );

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const getAccountTypeLabel = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1);
  };

  return (
    <div className="container">
      <h1 className="page-title">My Accounts</h1>

      <section aria-labelledby="accounts-list-heading">
        <h2 id="accounts-list-heading" className="sr-only">
          List of your accounts
        </h2>
        <div className="grid gap-2">
          {userAccounts.map((account) => (
            <article key={account.id} className="card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: "16px",
                }}
              >
                <div style={{ flex: 1 }}>
                  <div className="flex-between mb-1">
                    <h3 className="card-title">
                      {account.nickname ||
                        `${getAccountTypeLabel(account.type)} Account`}
                    </h3>
                    <span
                      style={{
                        padding: "4px 10px",
                        background: "var(--accent-2)",
                        color: "var(--accent)",
                        borderRadius: "6px",
                        fontSize: "12px",
                        fontWeight: 600,
                      }}
                    >
                      {getAccountTypeLabel(account.type)}
                    </span>
                  </div>
                  <p className="text-small text-muted mb-2">
                    Account Number: ****{account.lastFourDigits}
                  </p>

                  <div className="grid grid-2 gap-2 mt-2">
                    <div>
                      <p className="text-small text-muted">Current Balance</p>
                      <p style={{ fontSize: "22px", fontWeight: 700 }}>
                        {formatCurrency(account.balance)}
                      </p>
                    </div>
                    <div>
                      <p className="text-small text-muted">Available Balance</p>
                      <p style={{ fontSize: "22px", fontWeight: 700 }}>
                        {formatCurrency(account.availableBalance)}
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  style={{ display: "flex", gap: "8px", alignItems: "center" }}
                >
                  <Link
                    href={`/accounts/${account.id}`}
                    className="btn btn-primary"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Account actions */}
      <section className="mt-3">
        <h2 className="card-title mb-2">Account Actions</h2>
        <div className="grid grid-3">
          <Link href="/transfer" className="btn btn-secondary">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M12 3v18M5 10l7-7 7 7" />
            </svg>
            Transfer Funds
          </Link>
          <Link href="/transactions" className="btn btn-secondary">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M4 6h16v12H4z" />
              <path d="M4 10h16" />
            </svg>
            View Transactions
          </Link>
          <button
            className="btn btn-secondary"
            onClick={() => alert("Statement download feature - would generate PDF in production")}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M12 3v12" />
              <path d="M7 10l5 5 5-5" />
              <path d="M5 19h14" />
            </svg>
            Download Statement
          </button>
        </div>
      </section>
    </div>
  );
}
