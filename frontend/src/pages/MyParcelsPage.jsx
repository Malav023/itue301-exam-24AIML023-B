import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import ParcelCard from '../components/ParcelCard';

const STATUSES = ['all', 'booked', 'in-transit', 'out-for-delivery', 'delivered', 'cancelled'];

export default function MyParcelsPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    api('/parcels/my', { token })
      .then((data) => setParcels(data.parcels))
      .catch((err) => {
        if (err.status === 401) { logout(); navigate('/'); return; }
        setError('Unable to load your parcels. Please try again.');
      })
      .finally(() => setLoading(false));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function onCancel(trackingId) {
    const target = parcels.find((p) => p.trackingId === trackingId);
    try {
      const data = await api(`/parcels/${target._id}/cancel`, { token, method: 'PATCH' });
      setParcels((ps) => ps.map((p) => (p._id === target._id ? { ...p, ...data.parcel, originHubId: p.originHubId } : p)));
    } catch (err) {
      if (err.status === 401) { logout(); navigate('/'); return; }
      alert(err.message);
    }
  }

  const visible = filter === 'all' ? parcels : parcels.filter((p) => p.status === filter);

  return (
    <main>
      <h2>My Parcels</h2>
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>
      {loading && <p>Loading your parcels…</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && visible.length === 0 && <p>No parcels found.</p>}
      {visible.map((p) => (
        <ParcelCard key={p._id} trackingId={p.trackingId} destinationCity={p.destinationCity} weightKg={p.weightKg}
          serviceType={p.serviceType} status={p.status} charge={p.charge} onCancel={onCancel} />
      ))}
    </main>
  );
}
