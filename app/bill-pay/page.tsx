// SRS 3.3: Bill Payments - Add payees and schedule payments
// Usability Testing Scenario 3: Bill Payment with Recurring Schedule

'use client';

import { useState } from "react";
import { mockPayees } from "../../lib/mock/payees";
import { mockAccounts } from "../../lib/mock/accounts";

interface PaymentForm {
  payeeId: string;
  fromAccountId: string;
  amount: string;
  scheduledDate: string;
  recurring: boolean;
  frequency: "weekly" | "biweekly" | "monthly";
  memo: string;
}

export default function BillPayPage() {
  const [view, setView] = useState<"list" | "pay" | "add-payee" | "success">(
    "list"
  );
  const [form, setForm] = useState<PaymentForm>({
    payeeId: "",
    fromAccountId: "",
    amount: "",
    scheduledDate: "",
    recurring: false,
    frequency: "monthly",
    memo: "",
  });
  const [confirmationNumber, setConfirmationNumber] = useState("");

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const handlePayBill = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate
    if (!form.payeeId || !form.fromAccountId || !form.amount) {
      alert("Please fill in all required fields");
      return;
    }

    // Generate confirmation
    const confNum = `BILL-${new Date()
      .getFullYear()}${String(new Date().getMonth() + 1).padStart(2, "0")}${String(
      new Date().getDate()
    ).padStart(2, "0")}${String(Math.floor(Math.random() * 9999)).padStart(
      4,
      "0"
    )}`;
    setConfirmationNumber(confNum);
    setView("success");
  };

  const handleNewPayment = () => {
    setView("list");
    setForm({
      payeeId: "",
      fromAccountId: "",
      amount: "",
      scheduledDate: "",
      recurring: false,
      frequency: "monthly",
      memo: "",
    });
    setConfirmationNumber("");
  };

  return (
    <div className="container">
      <h1 className="page-title">Bill Payment</h1>

      {/* List View - Payees */}
      {view === "list" && (
        <>
          <section className="card mb-3" aria-labelledby="payees-heading">
            <div className="card-header">
              <h2 id="payees-heading" className="card-title">
                Your Payees
              </h2>
              <button
                className="btn btn-primary"
                onClick={() => setView("add-payee")}
              >
                + Add Payee
              </button>
            </div>

            <div className="grid gap-2">
              {mockPayees.map((payee) => (
                <div
                  key={payee.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "16px",
                    background: "var(--paper-2)",
                    borderRadius: "8px",
                  }}
                >
                  <div>
                    <h3 style={{ fontWeight: 700, marginBottom: "4px" }}>
                      {payee.name}
                    </h3>
                    <p className="text-small text-muted">
                      {payee.nickname && `${payee.nickname} • `}
                      {payee.category || payee.type}
                    </p>
                  </div>
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      setForm({ ...form, payeeId: payee.id });
                      setView("pay");
                    }}
                  >
                    Pay Bill
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section
            className="card"
            style={{ background: "var(--accent-2)", border: "none" }}
          >
            <div style={{ textAlign: "center", padding: "20px" }}>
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
                <path d="M12 5v14m-7-7h14" />
              </svg>
              <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>
                Need to add a new payee?
              </h3>
              <p className="text-small text-muted mb-2">
                Register new bill payees to manage all your payments in one place
              </p>
              <button
                className="btn btn-primary"
                onClick={() => setView("add-payee")}
              >
                Add New Payee
              </button>
            </div>
          </section>
        </>
      )}

      {/* Pay Bill Form */}
      {view === "pay" && (
        <section className="card" aria-labelledby="pay-form-heading">
          <h2 id="pay-form-heading" className="card-title mb-2">
            Schedule Bill Payment
          </h2>

          <form onSubmit={handlePayBill}>
            {/* Select Payee */}
            <div className="form-group">
              <label htmlFor="payee" className="form-label">
                Payee <span style={{ color: "var(--error)" }}>*</span>
              </label>
              <select
                id="payee"
                className="form-select"
                value={form.payeeId}
                onChange={(e) => setForm({ ...form, payeeId: e.target.value })}
                required
              >
                <option value="">Select a payee</option>
                {mockPayees.map((payee) => (
                  <option key={payee.id} value={payee.id}>
                    {payee.name} {payee.nickname && `(${payee.nickname})`}
                  </option>
                ))}
              </select>
            </div>

            {/* From Account */}
            <div className="form-group">
              <label htmlFor="from-account-pay" className="form-label">
                Pay From Account <span style={{ color: "var(--error)" }}>*</span>
              </label>
              <select
                id="from-account-pay"
                className="form-select"
                value={form.fromAccountId}
                onChange={(e) =>
                  setForm({ ...form, fromAccountId: e.target.value })
                }
                required
              >
                <option value="">Select an account</option>
                {mockAccounts.map((acc) => (
                  <option key={acc.id} value={acc.id}>
                    {acc.nickname || acc.type} - {formatCurrency(acc.balance)} -
                    ****{acc.lastFourDigits}
                  </option>
                ))}
              </select>
            </div>

            {/* Amount */}
            <div className="form-group">
              <label htmlFor="amount-pay" className="form-label">
                Payment Amount <span style={{ color: "var(--error)" }}>*</span>
              </label>
              <div style={{ position: "relative" }}>
                <span
                  style={{
                    position: "absolute",
                    left: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "var(--muted)",
                    fontWeight: 600,
                  }}
                >
                  $
                </span>
                <input
                  id="amount-pay"
                  type="number"
                  step="0.01"
                  min="0"
                  className="form-input"
                  style={{ paddingLeft: "28px" }}
                  placeholder="0.00"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Scheduled Date */}
            <div className="form-group">
              <label htmlFor="scheduled-date" className="form-label">
                Payment Date <span style={{ color: "var(--error)" }}>*</span>
              </label>
              <input
                id="scheduled-date"
                type="date"
                className="form-input"
                min={new Date().toISOString().split("T")[0]}
                value={form.scheduledDate}
                onChange={(e) =>
                  setForm({ ...form, scheduledDate: e.target.value })
                }
                required
              />
            </div>

            {/* Recurring Payment */}
            <div className="form-group">
              <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={form.recurring}
                  onChange={(e) =>
                    setForm({ ...form, recurring: e.target.checked })
                  }
                />
                <span className="form-label" style={{ marginBottom: 0 }}>
                  Make this a recurring payment
                </span>
              </label>
            </div>

            {/* Frequency (if recurring) */}
            {form.recurring && (
              <div className="form-group">
                <label htmlFor="frequency" className="form-label">
                  Payment Frequency
                </label>
                <select
                  id="frequency"
                  className="form-select"
                  value={form.frequency}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      frequency: e.target.value as PaymentForm["frequency"],
                    })
                  }
                >
                  <option value="weekly">Weekly</option>
                  <option value="biweekly">Bi-weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
            )}

            {/* Memo */}
            <div className="form-group">
              <label htmlFor="memo-pay" className="form-label">
                Memo (Optional)
              </label>
              <input
                id="memo-pay"
                type="text"
                className="form-input"
                placeholder="Add a note..."
                value={form.memo}
                onChange={(e) => setForm({ ...form, memo: e.target.value })}
              />
            </div>

            {/* Actions */}
            <div
              style={{
                display: "flex",
                gap: "12px",
                justifyContent: "flex-end",
                marginTop: "24px",
              }}
            >
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setView("list")}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Schedule Payment
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Add Payee Form */}
      {view === "add-payee" && (
        <section className="card" aria-labelledby="add-payee-heading">
          <h2 id="add-payee-heading" className="card-title mb-2">
            Add New Payee
          </h2>

          <div className="alert alert-info">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v4m0 4h.01" />
            </svg>
            <div>
              <strong>Feature Coming Soon</strong>
              <p style={{ margin: 0 }}>
                In the full application, this form would allow you to add new
                payees with their account information and payment details.
              </p>
            </div>
          </div>

          <div
            style={{
              padding: "40px 20px",
              textAlign: "center",
              background: "var(--paper-2)",
              borderRadius: "8px",
            }}
          >
            <p className="text-muted" style={{ marginBottom: "20px" }}>
              This prototype includes sample payees for testing purposes.
            </p>
            <button className="btn btn-primary" onClick={() => setView("list")}>
              Back to Payees
            </button>
          </div>
        </section>
      )}

      {/* Success */}
      {view === "success" && (
        <section className="card" aria-labelledby="success-heading-pay">
          <div className="alert alert-success">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            <div>
              <strong id="success-heading-pay">Payment Scheduled!</strong>
              <p style={{ margin: 0 }}>
                Your bill payment has been scheduled successfully.
              </p>
            </div>
          </div>

          <div
            style={{
              padding: "24px",
              background: "var(--paper-2)",
              borderRadius: "8px",
              marginTop: "20px",
            }}
          >
            <p className="text-small text-muted mb-1">Confirmation Number</p>
            <p
              style={{
                fontSize: "20px",
                fontWeight: 700,
                color: "var(--accent)",
                letterSpacing: "0.5px",
              }}
            >
              {confirmationNumber}
            </p>
          </div>

          <div className="grid grid-2 gap-2 mt-2">
            <div>
              <p className="text-small text-muted">Payee</p>
              <p style={{ fontWeight: 600 }}>
                {mockPayees.find((p) => p.id === form.payeeId)?.name}
              </p>
            </div>
            <div>
              <p className="text-small text-muted">Amount</p>
              <p style={{ fontWeight: 600, fontSize: "18px" }}>
                {formatCurrency(parseFloat(form.amount))}
              </p>
            </div>
            <div>
              <p className="text-small text-muted">Payment Date</p>
              <p style={{ fontWeight: 600 }}>
                {new Date(form.scheduledDate).toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
            <div>
              <p className="text-small text-muted">Frequency</p>
              <p style={{ fontWeight: 600 }}>
                {form.recurring
                  ? form.frequency.charAt(0).toUpperCase() +
                    form.frequency.slice(1)
                  : "One-time"}
              </p>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              marginTop: "32px",
            }}
          >
            <button
              className="btn btn-secondary"
              onClick={() => setView("list")}
            >
              View Payees
            </button>
            <button className="btn btn-primary" onClick={handleNewPayment}>
              Schedule Another Payment
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
