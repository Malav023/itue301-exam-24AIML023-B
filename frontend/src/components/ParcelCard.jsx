const STATUS_COLORS = {
  booked: '#2980b9',
  'in-transit': '#e67e22',
  'out-for-delivery': '#8e44ad',
  delivered: '#27ae60',
  cancelled: '#7f8c8d',
};

// Presentational only: no API calls here.
export default function ParcelCard({ trackingId, destinationCity, weightKg, serviceType, status, charge, onCancel }) {
  return (
    <div style={{ background: '#fff', border: '1px solid #ddd', borderRadius: 8, padding: 16, marginBottom: 12 }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <strong>{trackingId}</strong>
        {serviceType === 'express' && (
          <span style={{ background: '#c0392b', color: '#fff', fontSize: 12, padding: '2px 6px', borderRadius: 4 }}>EXPRESS</span>
        )}
        <span style={{ marginLeft: 'auto', background: STATUS_COLORS[status], color: '#fff', padding: '2px 10px', borderRadius: 999, fontSize: 13 }}>
          {status}
        </span>
      </div>
      <p>To: {destinationCity} · {weightKg} kg · {serviceType} · ₹{charge}</p>
      {status === 'booked' && <button onClick={() => onCancel(trackingId)}>Cancel</button>}
    </div>
  );
}
