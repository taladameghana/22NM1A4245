import React, { useState } from "react";

function App() {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleShorten = async () => {
    setLoading(true);
    setShortUrl("");
    setError("");
    try {
      const res = await fetch(
        https://is.gd/create.php?format=simple&url=${encodeURIComponent(longUrl)}`
      );
      const text = await res.text();
      if (text.startsWith("Error:")) {
        setError(text);
      } else {
        setShortUrl(text);
      }
    } catch (e) {
      setError("Failed to shorten URL");
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 500, margin: "auto", padding: 40, fontFamily: "Arial, sans-serif" }}>
      <h1>URL Shortener</h1>
      <input
        type="url"
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
        placeholder="Enter long URL"
        style={{ width: "80%", padding: 8, fontSize: 16 }}
      />
      <button
        onClick={handleShorten}
        disabled={loading || !longUrl}
        style={{ marginLeft: 8, padding: "8px 16px", fontSize: 16, cursor: loading || !longUrl ? 'not-allowed' : 'pointer' }}
      >
        {loading ? "Shortening..." : "Shorten"}
      </button>
      {shortUrl && (
        <div style={{ marginTop: 20, wordBreak: "break-all" }}>
          <strong>Short URL:</strong>{" "}
          <a href={shortUrl} target="_blank" rel="noopener noreferrer">
            {shortUrl}
          </a>
        </div>
      )}
      {error && (
        <div style={{ marginTop: 20, color: "red" }}>
          <strong>{error}</strong>
        </div>
      )}
    </div>
  );
}

export default App;
