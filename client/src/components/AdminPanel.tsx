import React, { useState, useEffect } from 'react';

type Item = {
  _id: string;
  originalUrl: string;
  shortId: string;
  clicks: number;
  createdAt: string;
};

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

export default function AdminPanel() {
  const [key, setKey] = useState('');
  const [authorized, setAuthorized] = useState(false);
  const [list, setList] = useState<Item[]>([]);
  const [err, setErr] = useState('');

  const login = async () => {
    setErr('');
    try {
      const res = await fetch(`${API_BASE}/api/admin/urls`, {
        headers: { 'x-admin-key': key }
      });
      if (res.status === 401) {
        setErr('Invalid admin key');
        setAuthorized(false);
        return;
      }
      const data = await res.json();
      setList(data);
      setAuthorized(true);
    } catch {
      setErr('Error fetching admin data');
    }
  };

  const deleteUrl = async (id: string) => {
    if (!confirm('Are you sure you want to delete this URL?')) return;
    try {
      await fetch(`${API_BASE}/api/admin/urls/${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-key': key }
      });
      // Remove it from UI without waiting for refresh
      setList(list.filter(item => item._id !== id));
    } catch (error) {
      console.error('Error deleting URL:', error);
    }
  };

  // Auto-refresh every 3 seconds when logged in
  useEffect(() => {
    if (!authorized) return;

    const fetchData = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/admin/urls`, {
          headers: { "x-admin-key": key }
        });
        const data = await res.json();
        setList(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, [authorized, key]);

  return (
    <div>
      {!authorized ? (
        <div>
          <p className="mb-2 text-sm text-slate-600">
            Enter admin key to view all shortened URLs
          </p>
          <div className="flex gap-2">
            <input
              className="flex-1 border rounded px-3 py-2"
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
            />
            <button
              onClick={login}
              className="bg-sky-600 hover:bg-sky-700 text-white px-4 rounded"
            >
              Login
            </button>
          </div>
          {err && <p className="text-red-600 mt-2">{err}</p>}
        </div>
      ) : (
        <div>
          <h3 className="font-medium mb-2">All Shortened URLs</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left border-b">
                <tr>
                  <th className="pb-2 pr-4">Short URL</th>
                  <th className="pb-2 pr-4">Original URL</th>
                  <th className="pb-2 pr-4">Clicks</th>
                  <th className="pb-2 pr-4">Created At</th>
                  <th className="pb-2">Actions</th>
                </tr>
              </thead>

              <tbody>
                {list.map((it) => (
                  <tr key={it._id} className="border-t">
                    <td className="py-2">
                      <a
                        href={`${API_BASE}/${it.shortId}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sky-700"
                      >
                        {API_BASE}/{it.shortId}
                      </a>
                    </td>
                    <td
                      className="py-2 max-w-[40ch] truncate"
                      title={it.originalUrl}
                    >
                      {it.originalUrl}
                    </td>
                    <td className="py-2">{it.clicks}</td>
                    <td className="py-2">
                      {new Date(it.createdAt).toLocaleString()}
                    </td>
                    <td className="py-2">
                      <button
                        onClick={() => deleteUrl(it._id)}
                        className="text-red-600 hover:text-red-800"
                        title="Delete URL"
                      >
                        🗑
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3">
            <button
              onClick={() => {
                setAuthorized(false);
                setList([]);
                setKey('');
              }}
              className="text-sm text-slate-600"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
