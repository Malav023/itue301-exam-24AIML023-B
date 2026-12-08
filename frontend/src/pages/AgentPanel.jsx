import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';

const FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];

export default function AgentPanel() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const [parcels, setParcels] = useState([]);
  const [hubs, setHubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fail = (err) => {
    if (err.status === 401) { logout(); navigate('/'); return; }
    setError(err.message);
  };

  useEffect(() => {
    Promise.all([api('/parcels', { token }), api('/hubs')])
      .then(([p, h]) => { setParcels(p.parcels); setHubs(h.hubs); })
      .catch(fail)
      .finally(() => setLoading(false));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function advance(p) {
    try {
      const { parcel } = await api(`/parcels/${p._id}/status`, { token, method: 'PATCH', body: { status: FLOW[FLOW.indexOf(p.status) + 1] } });
      setParcels((ps) => ps.map((x) => (x._id === p._id ? { ...x, status: parcel.status } : x)));
    } catch (err) { fail(err); }
  }

  async function toggleHub(h) {
    try {
      const { hub } = await api(`/hubs/${h._id}`, { token, method: 'PATCH' });
      setHubs((hs) => hs.map((x) => (x._id === hub._id ? hub : x)));
    } catch (err) { fail(err); }
  }

  return (
    <main>
      <h2>Agent Panel</h2>
      {loading && <p>Loading…</p>}
      {error && <p className="error">{error}</p>}

      <h3>Hubs</h3>
      {hubs.map((h) => (
        <p key={h._id}>
          {h.name} ({h.city}) · {h.isOperational ? 'operational' : 'closed'}{' '}
          <button onClick={() => toggleHub(h)}>{h.isOperational ? 'Close' : 'Reopen'}</button>
        </p>
      ))}

      <h3>Parcels</h3>
      {!loading && parcels.length === 0 && <p>No parcels yet.</p>}
      {parcels.map((p) => {
        const next = FLOW[FLOW.indexOf(p.status) + 1]; // undefined for delivered/cancelled
        return (
          <p key={p._id}>
            <strong>{p.trackingId}</strong> · {p.customerId?.name} → {p.destinationCity} · {p.status}{' '}
            {next && <button onClick={() => advance(p)}>Mark {next}</button>}
          </p>
        );
      })}
    </main>
  );
}
