// SRS 3.2: Fund Transfers - Multi-step transfer with validation and edge case handling
// Usability Testing Scenarios 2 & 5: Complex Fund Transfer and Edge Case - Network Interruption
// Based on fund_transfer.html flowchart

'use client';

import { useState } from "react";
import { mockAccounts, DAILY_TRANSFER_LIMIT } from "../../lib/mock/accounts";
import { mockPayees } from "../../lib/mock/payees";

type TransferStep = "input" | "confirm" | "processing" | "success" | "error";

interface TransferForm {
  fromAccountId: string;
  toAccountType: "own" | "easybank-customer" | "external";
  toAccountId: string;
  amount: string;
  memo: string;
  scheduleDate: string;
}

interface ValidationErrors {
  fromAccountId?: string;
  toAccountId?: string;
  amount?: string;
}

export default function TransferPage() {
  const [step, setStep] = useState<TransferStep>("input");
  const [form, setForm] = useState<TransferForm>({
    fromAccountId: "",
    toAccountType: "own",
    toAccountId: "",
    amount: "",
    memo: "",
    scheduleDate: "",
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [networkError, setNetworkError] = useState(false);
  const [confirmationNumber, setConfirmationNumber] = useState("");
  const [simulateFailure, setSimulateFailure] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  // Validate form
  const validate = (): boolean => {
    const newErrors: ValidationErrors = {};

    if (!form.fromAccountId) {
      newErrors.fromAccountId = "Please select an account to transfer from";
    }

    if (!form.toAccountId) {
      newErrors.toAccountId = "Please select an account to transfer to";
    }

    if (form.fromAccountId === form.toAccountId) {
      newErrors.toAccountId = "Cannot transfer to the same account";
    }

    const amount = parseFloat(form.amount);
    if (!form.amount || isNaN(amount) || amount <= 0) {
      newErrors.amount = "Please enter a valid amount greater than $0";
    } else {
      const fromAccount = mockAccounts.find(
        (acc) => acc.id === form.fromAccountId
      );
      if (fromAccount) {
        // Check sufficient balance
        if (amount > fromAccount.availableBalance) {
          newErrors.amount = `Insufficient funds. Available: ${formatCurrency(
            fromAccount.availableBalance
          )}`;
        }
        // Check daily limit
        if (amount > DAILY_TRANSFER_LIMIT) {
          newErrors.amount = `Amount exceeds daily transfer limit of ${formatCurrency(
            DAILY_TRANSFER_LIMIT
          )}`;
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle proceed to confirmation
  const handleProceedToConfirm = () => {
    if (validate()) {
      setStep("confirm");
    }
  };

  // Handle edit from confirmation
  const handleEditTransfer = () => {
    setStep("input");
  };

  // Simulate transfer processing with potential network error
  const handleConfirmTransfer = async () => {
    setStep("processing");
    setNetworkError(false);

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Simulate random network error (or forced failure)
    if (simulateFailure || Math.random() < 0.15) {
      setNetworkError(true);
      setStep("error");
      return;
    }

    // Success: generate confirmation number
    const confNum = `TXN-${new Date()
      .getFullYear()}${String(new Date().getMonth() + 1).padStart(2, "0")}${String(
      new Date().getDate()
    ).padStart(2, "0")}${String(Math.floor(Math.random() * 9999)).padStart(
      4,
      "0"
    )}`;
    setConfirmationNumber(confNum);
    setStep("success");
  };

  // Handle retry after network error
  const handleRetry = () => {
    setSimulateFailure(false);
    handleConfirmTransfer();
  };

  // Handle new transfer
  const handleNewTransfer = () => {
    setStep("input");
    setForm({
      fromAccountId: "",
      toAccountType: "own",
      toAccountId: "",
      amount: "",
      memo: "",
      scheduleDate: "",
    });
    setErrors({});
    setNetworkError(false);
    setConfirmationNumber("");
    setSimulateFailure(false);
  };

  // Get account name
  const getAccountName = (accountId: string) => {
    const account = mockAccounts.find((acc) => acc.id === accountId);
    if (account) {
      return `${account.nickname || account.type} (****${
        account.lastFourDigits
      })`;
    }
    const payee = mockPayees.find((p) => p.id === accountId);
    return payee?.name || "Unknown";
  };

  // Get available "to" accounts based on type
  const getToAccounts = () => {
    if (form.toAccountType === "own") {
      return mockAccounts.filter((acc) => acc.id !== form.fromAccountId);
    }
    if (form.toAccountType === "easybank-customer") {
      return mockPayees.filter((p) => p.type === "internal");
    }
    return mockPayees.filter((p) => p.type === "external");
  };

  return (
    <div className="container">
      <h1 className="page-title">Transfer Funds</h1>

      {/* Step indicator */}
      <div
        className="card mb-3"
        style={{ padding: "12px 20px" }}
        role="status"
        aria-live="polite"
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              color:
                step === "input" || step === "confirm"
                  ? "var(--accent)"
                  : "var(--muted)",
            }}
          >
            <span
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "50%",
                background:
                  step === "input" || step === "confirm"
                    ? "var(--accent)"
                    : "var(--line)",
                color:
                  step === "input" || step === "confirm"
                    ? "white"
                    : "var(--muted)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: "14px",
              }}
            >
              1
            </span>
            <span style={{ fontWeight: 600 }}>Enter Details</span>
          </div>
          <div style={{ flex: 1, height: "2px", background: "var(--line)" }} />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              color: step === "confirm" ? "var(--accent)" : "var(--muted)",
            }}
          >
            <span
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "50%",
                background:
                  step === "confirm" ? "var(--accent)" : "var(--line)",
                color: step === "confirm" ? "white" : "var(--muted)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: "14px",
              }}
            >
              2
            </span>
            <span style={{ fontWeight: 600 }}>Review & Confirm</span>
          </div>
          <div style={{ flex: 1, height: "2px", background: "var(--line)" }} />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              color:
                step === "success" || step === "error"
                  ? step === "success"
                    ? "var(--success)"
                    : "var(--error)"
                  : "var(--muted)",
            }}
          >
            <span
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "50%",
                background:
                  step === "success"
                    ? "var(--success)"
                    : step === "error"
                    ? "var(--error)"
                    : "var(--line)",
                color:
                  step === "success" || step === "error"
                    ? "white"
                    : "var(--muted)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: "14px",
              }}
            >
              {step === "success" ? "✓" : step === "error" ? "✕" : "3"}
            </span>
            <span style={{ fontWeight: 600 }}>Complete</span>
          </div>
        </div>
      </div>

      {/* Step 1: Input Form */}
      {step === "input" && (
        <section className="card" aria-labelledby="input-heading">
          <h2 id="input-heading" className="card-title mb-2">
            Transfer Details
          </h2>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleProceedToConfirm();
            }}
          >
            {/* From Account */}
            <div className="form-group">
              <label htmlFor="from-account" className="form-label">
                From Account <span style={{ color: "var(--error)" }}>*</span>
              </label>
              <select
                id="from-account"
                className={`form-select ${
                  errors.fromAccountId ? "error" : ""
                }`}
                value={form.fromAccountId}
                onChange={(e) =>
                  setForm({ ...form, fromAccountId: e.target.value })
                }
                aria-required="true"
                aria-invalid={!!errors.fromAccountId}
                aria-describedby={
                  errors.fromAccountId ? "from-account-error" : undefined
                }
              >
                <option value="">Select an account</option>
                {mockAccounts.map((acc) => (
                  <option key={acc.id} value={acc.id}>
                    {acc.nickname || acc.type} - {formatCurrency(acc.balance)} -
                    ****{acc.lastFourDigits}
                  </option>
                ))}
              </select>
              {errors.fromAccountId && (
                <div id="from-account-error" className="form-error" role="alert">
                  ⚠ {errors.fromAccountId}
                </div>
              )}
            </div>

            {/* To Account Type */}
            <div className="form-group">
              <label className="form-label">Transfer To</label>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                  <input
                    type="radio"
                    name="toAccountType"
                    value="own"
                    checked={form.toAccountType === "own"}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        toAccountType: e.target.value as any,
                        toAccountId: "",
                      })
                    }
                  />
                  <span>My Own Account</span>
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                  <input
                    type="radio"
                    name="toAccountType"
                    value="easybank-customer"
                    checked={form.toAccountType === "easybank-customer"}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        toAccountType: e.target.value as any,
                        toAccountId: "",
                      })
                    }
                  />
                  <span>Another EasyBank Customer</span>
                </label>
              </div>
            </div>

            {/* To Account */}
            <div className="form-group">
              <label htmlFor="to-account" className="form-label">
                To Account <span style={{ color: "var(--error)" }}>*</span>
              </label>
              <select
                id="to-account"
                className={`form-select ${errors.toAccountId ? "error" : ""}`}
                value={form.toAccountId}
                onChange={(e) =>
                  setForm({ ...form, toAccountId: e.target.value })
                }
                aria-required="true"
                aria-invalid={!!errors.toAccountId}
                aria-describedby={
                  errors.toAccountId ? "to-account-error" : undefined
                }
              >
                <option value="">Select destination account</option>
                {getToAccounts().map((acc) => {
                  if ("nickname" in acc) {
                    // It's an Account
                    const account = acc as import("../../lib/types").Account;
                    return (
                      <option key={account.id} value={account.id}>
                        {account.nickname || account.type} - ****
                        {account.lastFourDigits}
                      </option>
                    );
                  } else {
                    // It's a Payee
                    const payee = acc as import("../../lib/types").Payee;
                    return (
                      <option key={payee.id} value={payee.id}>
                        {payee.name}
                      </option>
                    );
                  }
                })}
              </select>
              {errors.toAccountId && (
                <div id="to-account-error" className="form-error" role="alert">
                  ⚠ {errors.toAccountId}
                </div>
              )}
            </div>

            {/* Amount */}
            <div className="form-group">
              <label htmlFor="amount" className="form-label">
                Amount <span style={{ color: "var(--error)" }}>*</span>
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
                  id="amount"
                  type="number"
                  step="0.01"
                  min="0"
                  className={`form-input ${errors.amount ? "error" : ""}`}
                  style={{ paddingLeft: "28px" }}
                  placeholder="0.00"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  aria-required="true"
                  aria-invalid={!!errors.amount}
                  aria-describedby={
                    errors.amount ? "amount-error" : "amount-helper"
                  }
                />
              </div>
              {errors.amount ? (
                <div id="amount-error" className="form-error" role="alert">
                  ⚠ {errors.amount}
                </div>
              ) : (
                <div id="amount-helper" className="form-helper">
                  Daily transfer limit: {formatCurrency(DAILY_TRANSFER_LIMIT)}
                </div>
              )}
            </div>

            {/* Memo */}
            <div className="form-group">
              <label htmlFor="memo" className="form-label">
                Memo (Optional)
              </label>
              <input
                id="memo"
                type="text"
                className="form-input"
                placeholder="Add a note..."
                maxLength={100}
                value={form.memo}
                onChange={(e) => setForm({ ...form, memo: e.target.value })}
              />
            </div>

            {/* Schedule Date */}
            <div className="form-group">
              <label htmlFor="schedule-date" className="form-label">
                Schedule For (Optional)
              </label>
              <input
                id="schedule-date"
                type="date"
                className="form-input"
                min={new Date().toISOString().split("T")[0]}
                value={form.scheduleDate}
                onChange={(e) =>
                  setForm({ ...form, scheduleDate: e.target.value })
                }
              />
              <div className="form-helper">
                Leave blank for immediate transfer
              </div>
            </div>

            {/* Debug: Simulate failure checkbox */}
            <div className="form-group" style={{ border: "1px dashed var(--warning)", padding: "12px", borderRadius: "8px", background: "var(--warning-bg)" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontSize: "13px", color: "var(--warning)" }}>
                <input
                  type="checkbox"
                  checked={simulateFailure}
                  onChange={(e) => setSimulateFailure(e.target.checked)}
                />
                <span><strong>Testing Mode:</strong> Simulate network error on next attempt</span>
              </label>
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
                onClick={handleNewTransfer}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Continue
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Step 2: Confirmation */}
      {step === "confirm" && (
        <section className="card" aria-labelledby="confirm-heading">
          <h2 id="confirm-heading" className="card-title mb-2">
            Review Transfer
          </h2>

          <div className="alert alert-info" role="status">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              style={{ flexShrink: 0 }}
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v4m0 4h.01" />
            </svg>
            <div>
              <strong>Please review your transfer details carefully</strong>
              <p style={{ margin: 0 }}>
                Make sure all information is correct before confirming.
              </p>
            </div>
          </div>

          <div className="grid gap-2 mt-2">
            <div
              style={{
                padding: "16px",
                background: "var(--paper-2)",
                borderRadius: "8px",
              }}
            >
              <p className="text-small text-muted mb-1">From Account</p>
              <p style={{ fontWeight: 600, fontSize: "16px" }}>
                {getAccountName(form.fromAccountId)}
              </p>
            </div>

            <div style={{ textAlign: "center", padding: "8px" }}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M12 3v18M5 16l7 7 7-7" />
              </svg>
            </div>

            <div
              style={{
                padding: "16px",
                background: "var(--paper-2)",
                borderRadius: "8px",
              }}
            >
              <p className="text-small text-muted mb-1">To Account</p>
              <p style={{ fontWeight: 600, fontSize: "16px" }}>
                {getAccountName(form.toAccountId)}
              </p>
            </div>

            <div
              style={{
                padding: "20px",
                background: "var(--accent-2)",
                borderRadius: "8px",
                textAlign: "center",
              }}
            >
              <p className="text-small text-muted mb-1">Transfer Amount</p>
              <p
                style={{
                  fontSize: "32px",
                  fontWeight: 800,
                  color: "var(--accent)",
                }}
              >
                {formatCurrency(parseFloat(form.amount))}
              </p>
            </div>

            {form.memo && (
              <div
                style={{
                  padding: "16px",
                  background: "var(--paper-2)",
                  borderRadius: "8px",
                }}
              >
                <p className="text-small text-muted mb-1">Memo</p>
                <p style={{ fontWeight: 600 }}>{form.memo}</p>
              </div>
            )}

            {form.scheduleDate && (
              <div
                style={{
                  padding: "16px",
                  background: "var(--paper-2)",
                  borderRadius: "8px",
                }}
              >
                <p className="text-small text-muted mb-1">Scheduled For</p>
                <p style={{ fontWeight: 600 }}>
                  {new Date(form.scheduleDate).toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            )}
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
              onClick={handleEditTransfer}
            >
              ← Edit Details
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleConfirmTransfer}
            >
              Confirm Transfer
            </button>
          </div>
        </section>
      )}

      {/* Step 3: Processing */}
      {step === "processing" && (
        <section className="card" aria-labelledby="processing-heading">
          <div
            style={{
              textAlign: "center",
              padding: "60px 20px",
            }}
            role="status"
            aria-live="polite"
            aria-label="Processing transfer"
          >
            <div className="spinner" style={{ margin: "0 auto 20px" }}></div>
            <h2
              id="processing-heading"
              style={{ fontSize: "20px", fontWeight: 700, marginBottom: "8px" }}
            >
              Processing Your Transfer
            </h2>
            <p className="text-muted">Please wait while we process your transfer...</p>
          </div>
        </section>
      )}

      {/* Step 4a: Success */}
      {step === "success" && (
        <section className="card" aria-labelledby="success-heading">
          <div
            className="alert alert-success"
            role="status"
            aria-live="polite"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              style={{ flexShrink: 0 }}
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            <div>
              <strong id="success-heading">Transfer Successful!</strong>
              <p style={{ margin: 0 }}>
                Your transfer has been completed successfully.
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
              <p className="text-small text-muted">From</p>
              <p style={{ fontWeight: 600 }}>
                {getAccountName(form.fromAccountId)}
              </p>
            </div>
            <div>
              <p className="text-small text-muted">To</p>
              <p style={{ fontWeight: 600 }}>
                {getAccountName(form.toAccountId)}
              </p>
            </div>
            <div>
              <p className="text-small text-muted">Amount</p>
              <p style={{ fontWeight: 600, fontSize: "18px" }}>
                {formatCurrency(parseFloat(form.amount))}
              </p>
            </div>
            <div>
              <p className="text-small text-muted">Date</p>
              <p style={{ fontWeight: 600 }}>
                {form.scheduleDate
                  ? new Date(form.scheduleDate).toLocaleDateString()
                  : new Date().toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              marginTop: "32px",
            }}
          >
            <button className="btn btn-secondary" onClick={() => window.print()}>
              Print Receipt
            </button>
            <button className="btn btn-primary" onClick={handleNewTransfer}>
              Make Another Transfer
            </button>
          </div>
        </section>
      )}

      {/* Step 4b: Error (Edge Case - Network Interruption) */}
      {step === "error" && (
        <section className="card" aria-labelledby="error-heading">
          <div className="alert alert-error" role="alert" aria-live="assertive">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              style={{ flexShrink: 0 }}
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v4m0 4h.01" />
            </svg>
            <div>
              <strong id="error-heading">Transfer Failed</strong>
              <p style={{ margin: 0 }}>
                {networkError
                  ? "We encountered a network error while processing your transfer. Your account has not been charged."
                  : "An unexpected error occurred. Please try again."}
              </p>
            </div>
          </div>

          <div
            style={{
              padding: "20px",
              background: "var(--paper-2)",
              borderRadius: "8px",
              marginTop: "20px",
            }}
          >
            <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "12px" }}>
              Your transfer details have been saved
            </h3>
            <div className="grid grid-2 gap-2">
              <div>
                <p className="text-small text-muted">From</p>
                <p style={{ fontWeight: 600 }}>
                  {getAccountName(form.fromAccountId)}
                </p>
              </div>
              <div>
                <p className="text-small text-muted">To</p>
                <p style={{ fontWeight: 600 }}>
                  {getAccountName(form.toAccountId)}
                </p>
              </div>
              <div>
                <p className="text-small text-muted">Amount</p>
                <p style={{ fontWeight: 600, fontSize: "18px" }}>
                  {formatCurrency(parseFloat(form.amount))}
                </p>
              </div>
              <div>
                <p className="text-small text-muted">Status</p>
                <p style={{ fontWeight: 600, color: "var(--error)" }}>
                  Not Completed
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              marginTop: "32px",
            }}
          >
            <button className="btn btn-secondary" onClick={handleEditTransfer}>
              Edit Transfer
            </button>
            <button className="btn btn-primary" onClick={handleRetry}>
              Retry Transfer
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
