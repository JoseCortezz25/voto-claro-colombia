'use client';

import { useState, useEffect } from 'react';
import { Twitter, Facebook, Link as LinkIcon, Check } from 'lucide-react';

export const ShareButtons = ({ candidateName }: { candidateName: string }) => {
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState('');

  useEffect(() => {
    setUrl(window.location.href);
  }, []);

  const shareText = `Lee el análisis de viabilidad de las propuestas de ${candidateName} en VotoClaro Colombia.`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const handleTwitter = () => {
    window.open(
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(shareText)}`,
      '_blank'
    );
  };

  const handleFacebook = () => {
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      '_blank'
    );
  };

  if (!url) return null; // Evitar problemas de hidratación

  return (
    <div className="mt-8 flex items-center gap-3">
      <span className="text-sm font-medium text-slate-500">
        Compartir análisis:
      </span>
      <button
        onClick={handleTwitter}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-900 hover:text-white"
        aria-label="Compartir en X (Twitter)"
      >
        <Twitter className="h-4 w-4" />
      </button>
      <button
        onClick={handleFacebook}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-[#1877F2] hover:text-white"
        aria-label="Compartir en Facebook"
      >
        <Facebook className="h-4 w-4" />
      </button>
      <button
        onClick={handleCopy}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200"
        aria-label="Copiar enlace"
        title={copied ? '¡Copiado!' : 'Copiar enlace'}
      >
        {copied ? (
          <Check className="h-4 w-4 text-emerald-600" />
        ) : (
          <LinkIcon className="h-4 w-4" />
        )}
      </button>
    </div>
  );
};
