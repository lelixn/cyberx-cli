"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

export default function CodeBlock({
  code,
  language = "bash",
  filename,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard
      .writeText(code)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  };

  return (
    <div className="cx-code-block" style={{ margin: "16px 0" }}>
      <div className="cx-code-block-header">
        <span>{filename || language}</span>
        <button
          className="cx-code-copy"
          onClick={handleCopy}
          aria-label="Copy code to clipboard"
        >
          {copied ? (
            <>
              <Check size={11} aria-hidden="true" />
              Copied!
            </>
          ) : (
            <>
              <Copy size={11} aria-hidden="true" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="cx-code-content">
        <code>{code}</code>
      </pre>
    </div>
  );
}
