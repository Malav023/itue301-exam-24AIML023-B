import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';

export default function BookParcelPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const [hubs, setHubs] = useState([]);
  const [originHubId, setOriginHubId] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [serviceType, setServiceType] = useState('standard');
  const [error, setError] = useState('');
  const [trackingId, setTrackingId] = useState('');

  useEffect(() => {
    api('/hubs')
      .then(({ hubs }) => {
        const open = hubs.filter((h) => h.isOperational);
        setHubs(open);
        if (open.length) setOriginHubId(open[0]._id);
      })
      .catch(() => setError('Unable to load hubs.'));
  }, []);

  // derived during render, not stored in state
  const w = parseFloat(weightKg);
  const estimate = w > 0 ? Math.round((50 + 20 * w) * (serviceType === 'express' ? 1.5 : 1)) : 0;

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setTrackingId('');
    try {
      const { parcel } = await api('/parcels', {
        token, method: 'POST',
        body: { originHubId, destinationCity, weightKg: Number(weightKg), serviceType },
      });
      setTrackingId(parcel.trackingId);
    } catch (err) {
      if (err.status === 401) { logout(); navigate('/'); return; }
      setError(err.message);
    }
  }

  return (
    <main>
      <h2>Book a Parcel</h2>
      <form onSubmit={onSubmit}>
        <select value={originHubId} onChange={(e) => setOriginHubId(e.target.value)} required>
          {hubs.map((h) => <option key={h._id} value={h._id}>{h.name} ({h.city})</option>)}
        </select>
        <input placeholder="Destination city" value={destinationCity} onChange={(e) => setDestinationCity(e.target.value)} required />
        <input type="number" step="0.1" min="0.1" max="30" placeholder="Weight (kg)" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} required />
        <select value={serviceType} onChange={(e) => setServiceType(e.target.value)}>
          <option value="standard">standard</option>
          <option value="express">express</option>
        </select>
        <strong>Estimated charge: ₹{estimate}</strong>
        {error && <p className="error">{error}</p>}
        <button type="submit">Book</button>
      </form>
      {trackingId && <p>Booked! Your tracking ID: <strong>{trackingId}</strong></p>}
    </main>
  );
}
