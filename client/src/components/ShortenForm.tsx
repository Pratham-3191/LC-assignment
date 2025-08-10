import React, { useState } from 'react';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

export default function ShortenForm() {
  const [url, setUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setShortUrl('');

    try {
      const resp = await fetch(`${API_BASE}/api/shorten`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ originalUrl: url })
      });

      if (!resp.ok) throw new Error('Failed to shorten URL');

      const data = await resp.json();
      setShortUrl(`${API_BASE}/${data.shortId}`);
      setUrl('');
    } catch (err) {
      setError('Error shortening URL');
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input
          type="url"
          placeholder="Enter your long URL"
          className="flex-1 border border-gray-300 rounded px-3 py-2"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
        />
        <button
          type="submit"
          className="bg-sky-600 hover:bg-sky-700 text-white px-5 py-2 rounded"
        >
          Shorten
        </button>
      </form>

      {error && <p className="text-red-600 mt-2">{error}</p>}
      {shortUrl && (
        <p className="mt-3 text-green-700">
          Short URL:{' '}
          <a
            href={shortUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sky-700 underline"
          >
            {shortUrl}
          </a>
        </p>
      )}
    </div>
  );
}
