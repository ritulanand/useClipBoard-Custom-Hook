import { useState } from "react";

function useClipboard() {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async (text) => {  // Add text parameter here
    // your try catch code here.
     try {
      await navigator.clipboard.writeText(text);
      setCopied(true);

      // reset after 2 seconds
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy text: ", error);
      setCopied(false);
    }
  };

  return { copied, copyToClipboard };
}

export default useClipboard;