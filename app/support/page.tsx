// SRS 3.4: Customer Support - Integrated chat and email support

'use client';

import { useState } from "react";

type SupportView = "hub" | "chat" | "email" | "email-sent";

export default function SupportPage() {
  const [view, setView] = useState<SupportView>("hub");
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<
    Array<{ sender: "user" | "bot"; message: string; time: string }>
  >([
    {
      sender: "bot",
      message:
        "Hello! I'm your EasyBank virtual assistant. How can I help you today?",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);
  const [emailForm, setEmailForm] = useState({
    subject: "",
    category: "general",
    message: "",
  });

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userMsg = {
      sender: "user" as const,
      message: chatMessage,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setChatHistory([...chatHistory, userMsg]);
    setChatMessage("");

    // Simulate bot response
    setTimeout(() => {
      const botMsg = {
        sender: "bot" as const,
        message:
          "Thank you for your message. In a production environment, this would connect you to our customer support team or provide automated responses. For urgent matters, please call 1-800-XXX-XXXX.",
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setChatHistory((prev) => [...prev, botMsg]);
    }, 1000);
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailForm.subject || !emailForm.message) {
      alert("Please fill in all required fields");
      return;
    }
    setView("email-sent");
  };

  return (
    <div className="container">
      <h1 className="page-title">Customer Support</h1>

      {/* Support Hub */}
      {view === "hub" && (
        <>
          <section className="card mb-3" aria-labelledby="contact-heading">
            <h2 id="contact-heading" className="card-title mb-2">
              How can we help you today?
            </h2>
            <p className="text-muted mb-3">
              Choose your preferred method to get in touch with our support team
            </p>

            <div className="grid grid-2">
              <button
                className="card"
                style={{
                  border: "2px solid var(--accent)",
                  cursor: "pointer",
                  textAlign: "center",
                  padding: "32px 20px",
                  background: "var(--paper)",
                }}
                onClick={() => setView("chat")}
              >
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  style={{ margin: "0 auto 16px" }}
                  aria-hidden="true"
                >
                  <path d="M21 12a8 8 0 1 1-3-6.3" />
                  <path d="M21 3v6h-6" />
                </svg>
                <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "8px" }}>
                  Live Chat
                </h3>
                <p className="text-small text-muted">
                  Chat with our support team in real-time
                </p>
                <span
                  style={{
                    display: "inline-block",
                    marginTop: "12px",
                    padding: "6px 12px",
                    background: "var(--success-bg)",
                    color: "var(--success)",
                    borderRadius: "6px",
                    fontSize: "12px",
                    fontWeight: 600,
                  }}
                >
                  Usually responds in 2-5 minutes
                </span>
              </button>

              <button
                className="card"
                style={{
                  border: "2px solid var(--line)",
                  cursor: "pointer",
                  textAlign: "center",
                  padding: "32px 20px",
                  background: "var(--paper)",
                }}
                onClick={() => setView("email")}
              >
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  style={{ margin: "0 auto 16px" }}
                  aria-hidden="true"
                >
                  <path d="M4 6h16v12H4z" />
                  <path d="M4 6l8 6 8-6" />
                </svg>
                <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "8px" }}>
                  Send Email
                </h3>
                <p className="text-small text-muted">
                  Send us a secure message for non-urgent inquiries
                </p>
                <span
                  style={{
                    display: "inline-block",
                    marginTop: "12px",
                    padding: "6px 12px",
                    background: "var(--accent-2)",
                    color: "var(--accent)",
                    borderRadius: "6px",
                    fontSize: "12px",
                    fontWeight: 600,
                  }}
                >
                  Response within 24 hours
                </span>
              </button>
            </div>
          </section>

          {/* Quick Links */}
          <section className="card" aria-labelledby="quick-links-heading">
            <h2 id="quick-links-heading" className="card-title mb-2">
              Frequently Accessed
            </h2>
            <div className="grid gap-2">
              <div
                style={{
                  padding: "16px",
                  background: "var(--paper-2)",
                  borderRadius: "8px",
                }}
              >
                <h3 style={{ fontWeight: 700, marginBottom: "8px" }}>
                  📞 Phone Support
                </h3>
                <p className="text-small text-muted mb-1">
                  Speak directly with a support representative
                </p>
                <p style={{ fontWeight: 700, fontSize: "18px" }}>
                  1-800-XXX-XXXX
                </p>
                <p className="text-small text-muted">
                  Available 24/7 for account emergencies
                </p>
              </div>

              <div
                style={{
                  padding: "16px",
                  background: "var(--paper-2)",
                  borderRadius: "8px",
                }}
              >
                <h3 style={{ fontWeight: 700, marginBottom: "8px" }}>
                  📧 Email Support
                </h3>
                <p className="text-small text-muted mb-1">
                  Direct email for general inquiries
                </p>
                <p style={{ fontWeight: 700, fontSize: "16px" }}>
                  support@easybank.com
                </p>
              </div>

              <div
                style={{
                  padding: "16px",
                  background: "var(--paper-2)",
                  borderRadius: "8px",
                }}
              >
                <h3 style={{ fontWeight: 700, marginBottom: "8px" }}>
                  📚 Help Center
                </h3>
                <p className="text-small text-muted">
                  Browse articles and guides for common questions
                </p>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Chat Interface */}
      {view === "chat" && (
        <section className="card" aria-labelledby="chat-heading">
          <div className="card-header">
            <h2 id="chat-heading" className="card-title">
              Live Chat Support
            </h2>
            <button
              className="btn btn-secondary"
              onClick={() => setView("hub")}
            >
              ← Back
            </button>
          </div>

          {/* Chat messages */}
          <div
            style={{
              height: "400px",
              overflowY: "auto",
              padding: "16px",
              background: "var(--paper-2)",
              borderRadius: "8px",
              marginBottom: "16px",
            }}
            role="log"
            aria-live="polite"
            aria-label="Chat conversation"
          >
            {chatHistory.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  marginBottom: "16px",
                  display: "flex",
                  justifyContent:
                    msg.sender === "user" ? "flex-end" : "flex-start",
                }}
              >
                <div
                  style={{
                    maxWidth: "70%",
                    padding: "12px 16px",
                    borderRadius: "12px",
                    background:
                      msg.sender === "user"
                        ? "var(--accent)"
                        : "var(--paper)",
                    color: msg.sender === "user" ? "white" : "var(--ink)",
                    border:
                      msg.sender === "bot" ? "1px solid var(--line)" : "none",
                  }}
                >
                  <p style={{ marginBottom: "4px" }}>{msg.message}</p>
                  <p
                    className="text-small"
                    style={{
                      opacity: 0.7,
                      fontSize: "11px",
                      textAlign: "right",
                    }}
                  >
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Chat input */}
          <form onSubmit={handleSendChat}>
            <div style={{ display: "flex", gap: "12px" }}>
              <input
                type="text"
                className="form-input"
                placeholder="Type your message..."
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                style={{ flex: 1 }}
                aria-label="Chat message"
              />
              <button type="submit" className="btn btn-primary">
                Send
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Email Form */}
      {view === "email" && (
        <section className="card" aria-labelledby="email-heading">
          <div className="card-header">
            <h2 id="email-heading" className="card-title">
              Send Secure Message
            </h2>
            <button
              className="btn btn-secondary"
              onClick={() => setView("hub")}
            >
              ← Back
            </button>
          </div>

          <form onSubmit={handleSendEmail}>
            <div className="form-group">
              <label htmlFor="email-category" className="form-label">
                Category <span style={{ color: "var(--error)" }}>*</span>
              </label>
              <select
                id="email-category"
                className="form-select"
                value={emailForm.category}
                onChange={(e) =>
                  setEmailForm({ ...emailForm, category: e.target.value })
                }
                required
              >
                <option value="general">General Inquiry</option>
                <option value="account">Account Question</option>
                <option value="transaction">Transaction Issue</option>
                <option value="technical">Technical Support</option>
                <option value="security">Security Concern</option>
                <option value="feedback">Feedback</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="email-subject" className="form-label">
                Subject <span style={{ color: "var(--error)" }}>*</span>
              </label>
              <input
                id="email-subject"
                type="text"
                className="form-input"
                placeholder="Brief description of your inquiry"
                value={emailForm.subject}
                onChange={(e) =>
                  setEmailForm({ ...emailForm, subject: e.target.value })
                }
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email-message" className="form-label">
                Message <span style={{ color: "var(--error)" }}>*</span>
              </label>
              <textarea
                id="email-message"
                className="form-textarea"
                rows={8}
                placeholder="Please provide details about your inquiry..."
                value={emailForm.message}
                onChange={(e) =>
                  setEmailForm({ ...emailForm, message: e.target.value })
                }
                required
              ></textarea>
              <div className="form-helper">
                Our support team will respond within 24 hours
              </div>
            </div>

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
                onClick={() => setView("hub")}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Email Sent Confirmation */}
      {view === "email-sent" && (
        <section className="card" aria-labelledby="sent-heading">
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
              <strong id="sent-heading">Message Sent Successfully!</strong>
              <p style={{ margin: 0 }}>
                We've received your inquiry and will respond within 24 hours.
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
            <h3 style={{ fontWeight: 700, marginBottom: "12px" }}>
              Your Message Summary
            </h3>
            <div className="grid gap-2">
              <div>
                <p className="text-small text-muted">Category</p>
                <p style={{ fontWeight: 600 }}>
                  {emailForm.category
                    .replace(/-/g, " ")
                    .split(" ")
                    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                    .join(" ")}
                </p>
              </div>
              <div>
                <p className="text-small text-muted">Subject</p>
                <p style={{ fontWeight: 600 }}>{emailForm.subject}</p>
              </div>
              <div>
                <p className="text-small text-muted">Reference Number</p>
                <p
                  style={{
                    fontWeight: 700,
                    color: "var(--accent)",
                    fontSize: "16px",
                  }}
                >
                  SUP-{new Date().getFullYear()}
                  {String(new Date().getMonth() + 1).padStart(2, "0")}
                  {String(Math.floor(Math.random() * 99999)).padStart(5, "0")}
                </p>
              </div>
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
              onClick={() => setView("hub")}
            >
              Back to Support Hub
            </button>
            <button
              className="btn btn-primary"
              onClick={() => {
                setView("email");
                setEmailForm({ subject: "", category: "general", message: "" });
              }}
            >
              Send Another Message
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
