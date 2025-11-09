// SRS 3.1: Account Management - Individual account detail view with transaction history

import Link from "next/link";
import { notFound } from "next/navigation";
import { mockAccounts } from "../../../lib/mock/accounts";
import { mockTransactions } from "../../../lib/mock/transactions";

export default async function AccountDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const account = mockAccounts.find((acc) => acc.id === id);

  if (!account) {
    notFound();
  }

  // Get transactions for this account
  const accountTransactions = mockTransactions.filter(
    (txn) => txn.accountId === account.id
  );

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="container">
      <div className="mb-2">
        <Link href="/accounts" className="btn btn-secondary">
          ← Back to Accounts
        </Link>
      </div>

      <h1 className="page-title">
        {account.nickname || `${account.type} Account`}
      </h1>

      {/* Account Summary Card */}
      <section className="card mb-3" aria-labelledby="account-summary-heading">
        <h2 id="account-summary-heading" className="card-title mb-2">
          Account Summary
        </h2>
        <div className="grid grid-3">
          <div>
            <p className="text-small text-muted mb-1">Account Number</p>
            <p style={{ fontWeight: 600 }}>****{account.lastFourDigits}</p>
          </div>
          <div>
            <p className="text-small text-muted mb-1">Account Type</p>
            <p style={{ fontWeight: 600 }}>
              {account.type.charAt(0).toUpperCase() + account.type.slice(1)}
            </p>
          </div>
          <div>
            <p className="text-small text-muted mb-1">Current Balance</p>
            <p style={{ fontSize: "24px", fontWeight: 700 }}>
              {formatCurrency(account.balance)}
            </p>
          </div>
        </div>
      </section>

      {/* Transaction History */}
      <section className="card" aria-labelledby="transaction-history-heading">
        <div className="card-header">
          <h2 id="transaction-history-heading" className="card-title">
            Transaction History
          </h2>
        </div>

        {accountTransactions.length === 0 ? (
          <p className="text-center text-muted" style={{ padding: "40px 20px" }}>
            No transactions found for this account.
          </p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th style={{ textAlign: "right" }}>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {accountTransactions.map((txn) => (
                  <tr key={txn.id}>
                    <td>{formatDate(txn.date)}</td>
                    <td>
                      <div>
                        <div style={{ fontWeight: 600 }}>{txn.description}</div>
                        {txn.confirmationNumber && (
                          <div className="text-small text-muted">
                            Conf: {txn.confirmationNumber}
                          </div>
                        )}
                      </div>
                    </td>
                    <td>
                      <span className="text-small text-muted">
                        {txn.category}
                      </span>
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        fontWeight: 600,
                        color:
                          txn.amount > 0 ? "var(--success)" : "var(--ink)",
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
        )}
      </section>
    </div>
  );
}
