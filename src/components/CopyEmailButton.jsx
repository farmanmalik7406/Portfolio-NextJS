import { useEffect, useRef, useState } from 'react';
import { FiCheck, FiCopy } from 'react-icons/fi';

function CopyEmailButton({ email }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(0);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      className={`btn btn--ghost btn--copy ${copied ? 'is-copied' : ''}`}
      onClick={handleCopy}
      aria-live="polite"
    >
      <span className="btn--copy__icon">
        {copied ? <FiCheck /> : <FiCopy />}
      </span>
      <span>{copied ? 'Email copied' : email}</span>
    </button>
  );
}

export default CopyEmailButton;
