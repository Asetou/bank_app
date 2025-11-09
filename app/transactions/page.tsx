// SRS 3.1: Account Management - Transaction History with search and filters
// Usability Testing Scenario 4: Transaction History Investigation and Statement Download

'use client';

import { useState } from "react";
import { mockTransactions } from "../../lib/mock/transactions";
import { mockAccounts } from "../../lib/mock/accounts";

export default function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAccount, setSelectedAccount] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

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

  // Filter transactions
  const filteredTransactions = mockTransactions.filter((txn) => {
    // Search term
    if (
      searchTerm &&
      !txn.description.toLowerCase().includes(searchTerm.toLowerCase())
    ) {
      return false;
    }

    // Account filter
    if (selectedAccount !== "all" && txn.accountId !== selectedAccount) {
      return false;
    }

    // Type filter
    if (selectedType !== "all" && txn.type !== selectedType) {
      return false;
    }

    // Category filter
    if (selectedCategory !== "all" && txn.category !== selectedCategory) {
      return false;
    }

    // Date range filter
    const txnDate = new Date(txn.date);
    if (startDate && txnDate < new Date(startDate)) {
      return false;
    }
    if (endDate && txnDate > new Date(endDate)) {
      return false;
    }

    return true;
  });

  // Get unique categories
  const categories = Array.from(
    new Set(mockTransactions.map((t) => t.category))
  );

  // Handle statement download (simulated)
  const handleDownloadStatement = () => {
    const data = filteredTransactions.map((txn) => ({
      Date: formatDate(txn.date),
      Description: txn.description,
      Category: txn.category,
      Amount: formatCurrency(txn.amount),
      Status: txn.status,
      Confirmation: txn.confirmationNumber || "N/A",
    }));

    const csvContent =
      "data:text/csv;charset=utf-8," +
      Object.keys(data[0]).join(",") +
      "\n" +
      data.map((row) => Object.values(row).join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `easybank-statement-${new Date().toISOString().split("T")[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    alert("Statement downloaded successfully!");
  };

  return (
    <div className="container">
      <h1 className="page-title">Transaction History</h1>

      {/* Filters Card */}
      <section className="card mb-3" aria-labelledby="filters-heading">
        <h2 id="filters-heading" className="card-title mb-2">
          Search & Filter Transactions
        </h2>

        <div className="grid grid-2 gap-2 mb-2">
          {/* Search */}
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="search" className="form-label">
              Search Description
            </label>
            <input
              id="search"
              type="text"
              className="form-input"
              placeholder="Search by description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Account filter */}
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="account-filter" className="form-label">
              Account
            </label>
            <select
              id="account-filter"
              className="form-select"
              value={selectedAccount}
              onChange={(e) => setSelectedAccount(e.target.value)}
            >
              <option value="all">All Accounts</option>
              {mockAccounts.map((acc) => (
                <option key={acc.id} value={acc.id}>
                  {acc.nickname || `${acc.type} ****${acc.lastFourDigits}`}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-3 gap-2">
          {/* Type filter */}
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="type-filter" className="form-label">
              Transaction Type
            </label>
            <select
              id="type-filter"
              className="form-select"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
            >
              <option value="all">All Types</option>
              <option value="debit">Debit</option>
              <option value="credit">Credit</option>
            </select>
          </div>

          {/* Category filter */}
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="category-filter" className="form-label">
              Category
            </label>
            <select
              id="category-filter"
              className="form-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Date range */}
          <div style={{ display: "flex", gap: "8px", alignItems: "flex-end" }}>
            <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
              <label htmlFor="start-date" className="form-label">
                From
              </label>
              <input
                id="start-date"
                type="date"
                className="form-input"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
              <label htmlFor="end-date" className="form-label">
                To
              </label>
              <input
                id="end-date"
                type="date"
                className="form-input"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div
          className="mt-2"
          style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}
        >
          <button
            className="btn btn-secondary"
            onClick={() => {
              setSearchTerm("");
              setSelectedAccount("all");
              setSelectedType("all");
              setSelectedCategory("all");
              setStartDate("");
              setEndDate("");
            }}
          >
            Clear Filters
          </button>
          <button className="btn btn-primary" onClick={handleDownloadStatement}>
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

      {/* Results */}
      <section className="card" aria-labelledby="results-heading">
        <div className="card-header">
          <h2 id="results-heading" className="card-title">
            Transaction Results
          </h2>
          <span className="text-small text-muted">
            Showing {filteredTransactions.length} of {mockTransactions.length}{" "}
            transactions
          </span>
        </div>

        {filteredTransactions.length === 0 ? (
          <div
            className="text-center text-muted"
            style={{ padding: "60px 20px" }}
          >
            <p style={{ fontSize: "18px", marginBottom: "8px" }}>
              No transactions found
            </p>
            <p className="text-small">
              Try adjusting your filters or search term
            </p>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Account</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th style={{ textAlign: "right" }}>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((txn) => {
                  const account = mockAccounts.find(
                    (acc) => acc.id === txn.accountId
                  );
                  return (
                    <tr key={txn.id}>
                      <td>{formatDate(txn.date)}</td>
                      <td className="text-small">
                        {account?.nickname ||
                          `****${account?.lastFourDigits || "----"}`}
                      </td>
                      <td>
                        <div>
                          <div style={{ fontWeight: 600 }}>
                            {txn.description}
                          </div>
                          {txn.confirmationNumber && (
                            <div className="text-small text-muted">
                              {txn.confirmationNumber}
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
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
