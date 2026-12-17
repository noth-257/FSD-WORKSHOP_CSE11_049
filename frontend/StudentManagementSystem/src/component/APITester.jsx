import React, { useState } from "react";

const APITester = ({ onBack }) => {
  const [method, setMethod] = useState("GET");
  const [url, setUrl] = useState("https://jsonplaceholder.typicode.com/posts/1");
  const [headers, setHeaders] = useState(
    "Content-Type: application/json"
  );
  const [body, setBody] = useState("");
  const [response, setResponse] = useState(null);
  const [status, setStatus] = useState(null);
  const [responseTime, setResponseTime] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const parseHeaders = () => {
    const result = {};

    headers.split("\n").forEach((line) => {
      const index = line.indexOf(":");

      if (index !== -1) {
        const key = line.slice(0, index).trim();
        const value = line.slice(index + 1).trim();

        if (key) {
          result[key] = value;
        }
      }
    });

    return result;
  };

  const sendRequest = async () => {
    if (!url.trim()) {
      setError("Please enter a request URL.");
      return;
    }

    setLoading(true);
    setError("");
    setResponse(null);
    setStatus(null);
    setResponseTime(null);

    const startTime = performance.now();

    try {
      const options = {
        method,
        headers: parseHeaders(),
      };

      if (method !== "GET" && method !== "HEAD" && body.trim()) {
        options.body = body;
      }

      const res = await fetch(url, options);
      const endTime = performance.now();

      setStatus(res.status);
      setResponseTime(Math.round(endTime - startTime));

      const contentType = res.headers.get("content-type");

      if (contentType?.includes("application/json")) {
        const data = await res.json();
        setResponse(data);
      } else {
        const text = await res.text();
        setResponse(text);
      }
    } catch (err) {
      setError(
        "Request failed. Check the URL, CORS settings, and your network connection."
      );
    } finally {
      setLoading(false);
    }
  };

  const formatResponse = () => {
    if (typeof response === "string") {
      return response;
    }

    return JSON.stringify(response, null, 2);
  };

  const statusColor =
    status >= 200 && status < 300
      ? "#16a34a"
      : status >= 400
      ? "#dc2626"
      : "#d97706";

  return (
    <div className="api-page">
      <div className="api-topbar">
        <div className="brand">
          <div className="brand-icon">⚡</div>

          <div>
            <h2>API Tester</h2>
            <span>Test your APIs quickly</span>
          </div>
        </div>

        <button className="back-btn" onClick={onBack}>
          ← Dashboard
        </button>
      </div>

      <div className="api-content">
        <div className="request-card">
          <div className="card-header">
            <div>
              <h3>New Request</h3>
              <p>Configure and send an HTTP request</p>
            </div>
          </div>

          <div className="url-row">
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className={`method-select ${method.toLowerCase()}`}
            >
              <option>GET</option>
              <option>POST</option>
              <option>PUT</option>
              <option>PATCH</option>
              <option>DELETE</option>
              <option>HEAD</option>
            </select>

            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://api.example.com/users"
              className="url-input"
            />

            <button
              className="send-btn"
              onClick={sendRequest}
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Request"}
            </button>
          </div>

          <div className="form-section">
            <label>Headers</label>

            <p className="field-help">
              Enter one header per line using{" "}
              <code>Header-Name: value</code>
            </p>

            <textarea
              value={headers}
              onChange={(e) => setHeaders(e.target.value)}
              placeholder={`Content-Type: application/json
Authorization: Bearer your-token`}
              rows="5"
            />
          </div>

          {method !== "GET" && method !== "HEAD" && (
            <div className="form-section">
              <label>Request Body</label>

              <p className="field-help">
                Enter JSON or any other request payload.
              </p>

              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder={`{
  "name": "John Doe",
  "email": "john@example.com"
}`}
                rows="9"
              />
            </div>
          )}

          {error && (
            <div className="error-box">
              <span>⚠</span>
              {error}
            </div>
          )}
        </div>

        <div className="response-card">
          <div className="response-header">
            <div>
              <h3>Response</h3>
              <p>Server response will appear here</p>
            </div>

            {status && (
              <div
                className="response-meta"
                style={{ color: statusColor }}
              >
                <span className="status-dot" />
                {status}
                <span className="response-time">
                  {responseTime} ms
                </span>
              </div>
            )}
          </div>

          <div className="response-body">
            {loading ? (
              <div className="empty-state">
                <div className="spinner" />
                <h4>Sending request...</h4>
                <p>Waiting for the server response.</p>
              </div>
            ) : response !== null ? (
              <pre>{formatResponse()}</pre>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">↗</div>
                <h4>No response yet</h4>
                <p>
                  Configure your request above and click
                  <strong> Send Request</strong>.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        * {
          box-sizing: border-box;
        }

        .api-page {
          min-height: 100vh;
          background: #f6f8fb;
          color: #172033;
          font-family:
            Inter,
            ui-sans-serif,
            system-ui,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            sans-serif;
        }

        .api-topbar {
          height: 76px;
          padding: 0 42px;
          background: #ffffff;
          border-bottom: 1px solid #e8ecf2;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .brand-icon {
          width: 40px;
          height: 40px;
          border-radius: 11px;
          background: #635bff;
          color: white;
          display: grid;
          place-items: center;
          font-size: 20px;
          box-shadow: 0 7px 18px rgba(99, 91, 255, 0.25);
        }

        .brand h2 {
          margin: 0;
          font-size: 17px;
          font-weight: 700;
        }

        .brand span {
          color: #8a94a6;
          font-size: 12px;
        }

        .back-btn {
          border: 1px solid #e0e5ed;
          background: white;
          color: #4c5668;
          border-radius: 9px;
          padding: 10px 15px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.2s;
        }

        .back-btn:hover {
          border-color: #635bff;
          color: #635bff;
          background: #f8f7ff;
        }

        .api-content {
          max-width: 1450px;
          margin: 0 auto;
          padding: 32px 35px 50px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .request-card,
        .response-card {
          background: white;
          border: 1px solid #e5e9f0;
          border-radius: 16px;
          box-shadow: 0 5px 20px rgba(20, 31, 56, 0.035);
          overflow: hidden;
        }

        .card-header,
        .response-header {
          padding: 23px 25px;
          border-bottom: 1px solid #edf0f4;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .card-header h3,
        .response-header h3 {
          margin: 0 0 4px;
          font-size: 16px;
        }

        .card-header p,
        .response-header p {
          margin: 0;
          color: #8a94a6;
          font-size: 12px;
        }

        .url-row {
          display: flex;
          padding: 22px 25px;
          gap: 10px;
          border-bottom: 1px solid #edf0f4;
        }

        .method-select {
          width: 105px;
          border: 1px solid #dfe4ec;
          border-radius: 9px;
          padding: 0 10px;
          font-size: 13px;
          font-weight: 700;
          background: white;
          outline: none;
          cursor: pointer;
        }

        .method-select.get {
          color: #16a34a;
        }

        .method-select.post {
          color: #2563eb;
        }

        .method-select.put,
        .method-select.patch {
          color: #d97706;
        }

        .method-select.delete {
          color: #dc2626;
        }

        .url-input {
          flex: 1;
          min-width: 0;
          height: 43px;
          border: 1px solid #dfe4ec;
          border-radius: 9px;
          padding: 0 13px;
          color: #ffffff;
          outline: none;
          font-size: 13px;
          background-color: #505050;
        }

        .url-input:focus,
        textarea:focus,
        .method-select:focus {
          border-color: #8b85ff;
          box-shadow: 0 0 0 3px rgba(99, 91, 255, 0.08);
        }

        .send-btn {
          border: 0;
          background: #635bff;
          color: white;
          height: 43px;
          padding: 0 18px;
          border-radius: 9px;
          font-weight: 650;
          font-size: 13px;
          cursor: pointer;
          white-space: nowrap;
          transition: 0.2s;
        }

        .send-btn:hover {
          background: #5148ed;
          transform: translateY(-1px);
        }

        .send-btn:disabled {
          opacity: 0.65;
          cursor: not-allowed;
          transform: none;
        }

        .form-section {
          padding: 20px 25px 0;
        }

        .form-section:last-of-type {
          padding-bottom: 25px;
        }

        .form-section label {
          display: block;
          font-size: 13px;
          font-weight: 700;
          color: #30394b;
          margin-bottom: 5px;
        }

        .field-help {
          color: #9aa3b2;
          font-size: 11px;
          margin: 0 0 9px;
        }

        code {
          background: #f2f3f7;
          padding: 2px 5px;
          border-radius: 4px;
          color: #635bff;
        }

        textarea {
          display: block;
          width: 100%;
          resize: vertical;
          border: 1px solid #dfe4ec;
          border-radius: 9px;
          padding: 12px;
          outline: none;
          font-family: "SFMono-Regular", Consolas, monospace;
          font-size: 12px;
          line-height: 1.6;
          color: #334155;
          background: #fcfdff;
        }

        .error-box {
          margin: 20px 25px 25px;
          padding: 13px 15px;
          border-radius: 9px;
          background: #fff4f4;
          border: 1px solid #ffd6d6;
          color: #c62828;
          font-size: 12px;
          display: flex;
          gap: 9px;
          align-items: center;
        }

        .response-meta {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 13px;
          font-weight: 700;
        }

        .status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: currentColor;
        }

        .response-time {
          margin-left: 8px;
          color: #8a94a6;
          font-size: 11px;
          font-weight: 500;
        }

        .response-body {
          min-height: 560px;
          background: #fbfcfe;
          position: relative;
        }

        .response-body pre {
          margin: 0;
          padding: 22px;
          overflow: auto;
          min-height: 560px;
          max-height: 700px;
          color: #334155;
          font-family: "SFMono-Regular", Consolas, monospace;
          font-size: 12px;
          line-height: 1.65;
          white-space: pre-wrap;
          word-break: break-word;
        }

        .empty-state {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: #8e98a8;
        }

        .empty-icon {
          width: 50px;
          height: 50px;
          border-radius: 14px;
          background: #f0efff;
          color: #635bff;
          display: grid;
          place-items: center;
          font-size: 23px;
          margin-bottom: 15px;
        }

        .empty-state h4 {
          margin: 0 0 6px;
          color: #424b5c;
          font-size: 14px;
        }

        .empty-state p {
          margin: 0;
          max-width: 270px;
          font-size: 12px;
          line-height: 1.6;
        }

        .empty-state strong {
          color: #635bff;
        }

        .spinner {
          width: 30px;
          height: 30px;
          border: 3px solid #e3e1ff;
          border-top-color: #635bff;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
          margin-bottom: 16px;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        @media (max-width: 1000px) {
          .api-content {
            grid-template-columns: 1fr;
          }

          .response-body,
          .response-body pre {
            min-height: 450px;
          }
        }

        @media (max-width: 650px) {
          .api-topbar {
            padding: 0 18px;
          }

          .api-content {
            padding: 20px 15px 40px;
          }

          .url-row {
            flex-wrap: wrap;
          }

          .method-select {
            width: 100%;
            height: 43px;
          }

          .url-input {
            flex-basis: 100%;
          }

          .send-btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default APITester;
