import { useState } from "react";
import "./Hero.css";

// REUSABLE INVESTIGATION REPORT
function InvestigationReport({ result, onReset, type }) {
  if (!result) return null;

  return (
    <div className="report">
      <div className="report-header">
        {result.demoMode
          ? "DEMO INVESTIGATION REPORT"
          : "AI INVESTIGATION REPORT"}
      </div>

      {type === "link" && (
        <p className="checked-url">Checked URL: {result.checkedUrl}</p>
      )}

      <h2>{result.category}</h2>

      <p className="report-summary">{result.summary}</p>

      <div className="risk-score">
        <span>Risk assessment</span>
        <strong>{result.riskScore}/100</strong>

        <div className="risk-track">
          <div
            className={`risk-fill ${result.riskLevel?.toLowerCase()}`}
            style={{
              width: `${Math.min(
                100,
                Math.max(0, Number(result.riskScore) || 0),
              )}%`,
            }}
          />
        </div>

        <p>Risk level: {result.riskLevel}</p>
      </div>

      <h3>Warning signs detected</h3>

      <div className="report-list">
        {result.warningSigns?.map((item, index) => (
          <div className="report-item" key={index}>
            <span className="warning-icon">!</span>
            <div>
              <strong>{item.title}</strong>
              <p>{item.explanation}</p>
            </div>
          </div>
        ))}
      </div>

      <h3>What should you do?</h3>

      <div className="recommendations">
        {result.recommendations?.map((item, index) => (
          <div className="recommendation-item" key={index}>
            <span>✓</span>
            {item}
          </div>
        ))}
      </div>

      <button className="new-investigation" onClick={onReset} type="button">
        {type === "link"
          ? "Check another link →"
          : "Investigate another message →"}
      </button>

      <p className="report-disclaimer">
        {type === "link"
          ? "AI-generated URL pattern assessment only. The website was not visited or checked against a live threat database. This is not proof that a link is safe or malicious."
          : result.demoMode
            ? "SIMULATED DEMO: This report uses illustrative sample findings."
            : "AI-generated assessment based on submitted content. Not a guarantee of safety or proof of fraud."}
      </p>
    </div>
  );
}

// MAIN HERO COMPONENT
export default function Hero() {
  const [activeTab, setActiveTab] = useState("message");

  // Message states
  const [message, setMessage] = useState("");
  const [messageResult, setMessageResult] = useState(null);
  const [messageLoading, setMessageLoading] = useState(false);
  const [messageError, setMessageError] = useState("");

  // Link states
  const [url, setUrl] = useState("");
  const [linkResult, setLinkResult] = useState(null);
  const [linkLoading, setLinkLoading] = useState(false);
  const [linkError, setLinkError] = useState("");

  // MESSAGE INVESTIGATION
  async function handleMessageSubmit(e) {
    e.preventDefault();

    if (!message.trim()) return;

    setMessageLoading(true);
    setMessageError("");
    setMessageResult(null);

    try {
      const response = await fetch(
        "https://trustlens-api-wine.vercel.app/api/investigate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ message }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Investigation failed.");
      }

      setMessageResult(data);
    } catch (err) {
      setMessageError(err.message);
    } finally {
      setMessageLoading(false);
    }
  }

  // LINK INVESTIGATION
  async function handleLinkSubmit(e) {
    e.preventDefault();

    if (!url.trim()) return;

    setLinkLoading(true);
    setLinkError("");
    setLinkResult(null);

    try {
      const response = await fetch(
        "https://trustlens-api-wine.vercel.app/api/check-link",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ url }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Link checking failed.");
      }

      setLinkResult(data);
    } catch (err) {
      setLinkError(err.message);
    } finally {
      setLinkLoading(false);
    }
  }

  // RESET FUNCTIONS
  function resetMessage() {
    setMessage("");
    setMessageResult(null);
    setMessageError("");
  }

  function resetLink() {
    setUrl("");
    setLinkResult(null);
    setLinkError("");
  }

  return (
    <section className="hero" id="home">
      <div className="hero-badge">
        <span className="status-dot"></span>
        AI-POWERED SCAM INVESTIGATION
      </div>

      <h1>
        Trust your instincts.
        <br />
        <span>Verify everything.</span>
      </h1>

      <p className="hero-description">
        Suspicious message? Unusual job offer? Strange payment request? Let
        TrustLens investigate before you take the risk.
      </p>

      {/* MODE SELECTOR */}
      <div className="investigation-tabs">
        <button
          type="button"
          className={activeTab === "message" ? "active" : ""}
          onClick={() => setActiveTab("message")}
        >
          Message Analysis
        </button>

        <button
          type="button"
          className={activeTab === "link" ? "active" : ""}
          onClick={() => setActiveTab("link")}
        >
          Link Checking
        </button>
      </div>

      {/* MESSAGE ANALYSIS */}
      {activeTab === "message" && (
        <>
          <form
            className="investigation-box"
            onSubmit={handleMessageSubmit}
            id="investigate"
          >
            <div className="input-heading">
              <span>START AN INVESTIGATION</span>
              <span className="input-icon">✦</span>
            </div>

            <textarea
              placeholder="Paste a suspicious message, job offer or payment request here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={messageLoading}
            />

            <div className="input-footer">
              <span>Keep yourself one step ahead.</span>

              <button
                type="submit"
                disabled={!message.trim() || messageLoading}
              >
                {messageLoading ? "Investigating..." : "Investigate →"}
              </button>
            </div>
          </form>

          {messageError && (
            <p className="investigation-error">{messageError}</p>
          )}

          {messageLoading && (
            <div className="loading-message">
              TrustLens is examining your message...
            </div>
          )}

          <InvestigationReport
            result={messageResult}
            onReset={resetMessage}
            type="message"
          />
        </>
      )}

      {/* LINK CHECKING */}
      {activeTab === "link" && (
        <>
          <form className="investigation-box" onSubmit={handleLinkSubmit}>
            <div className="input-heading">
              <span>CHECK A SUSPICIOUS LINK</span>
              <span className="input-icon">✦</span>
            </div>

            <input
              type="url"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              disabled={linkLoading}
              required
            />

            <div className="input-footer">
              <span>Don't click before you verify.</span>

              <button type="submit" disabled={!url.trim() || linkLoading}>
                {linkLoading ? "Checking..." : "Check Link →"}
              </button>
            </div>
          </form>

          {linkError && <p className="investigation-error">{linkError}</p>}

          {linkLoading && (
            <div className="loading-message">
              TrustLens is assessing your URL...
            </div>
          )}

          <InvestigationReport
            result={linkResult}
            onReset={resetLink}
            type="link"
          />
        </>
      )}

      <div className="hero-trust">
        <span>MESSAGE ANALYSIS</span>
        <span>LINK CHECKING</span>
        <span>SCAM DETECTION</span>
      </div>
    </section>
  );
}
