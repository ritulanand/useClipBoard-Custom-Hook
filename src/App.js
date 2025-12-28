import React, { useState } from "react";
import useClipboard from "./useClipBoard";

function App() {
  const [textToCopy, setTextToCopy] = useState("This is some text to copy!");
  const { copied, copyToClipboard } = useClipboard();

  const handleChange = (e) => {
    setTextToCopy(e.target.value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Clipboard Example</h1>
      <textarea
        rows="4"
        cols="50"
        value={textToCopy}
        onChange={handleChange}
        style={{ marginBottom: "10px" }}
      />
      <br />
      <button onClick={() => copyToClipboard(textToCopy)}>
        Copy to Clipboard
      </button>
      {copied && (
        <p style={{ color: "green", marginTop: "10px" }}>
          Text copied to clipboard!
        </p>
      )}
    </div>
  );
}

export default App;
