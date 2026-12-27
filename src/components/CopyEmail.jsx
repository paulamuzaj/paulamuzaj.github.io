import { useEffect, useState } from "react";

export default function CopyEmail({ email }) {
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 1500);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      setStatus("Copy failed");
    }
  };

  return (
    <button type="button" className="link copy" onClick={copy} title="Copy email address">
      <span className={status ? "copy-hidden" : undefined}>{email}</span>
      <span className="copy-status" role="status">{status}</span>
    </button>
  );
}
