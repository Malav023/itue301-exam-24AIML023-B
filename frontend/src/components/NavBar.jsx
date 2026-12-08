import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { token, role, customer, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav>
      <strong style={{ color: '#fff' }}>SwiftParcel</strong>
      {!token && <Link to="/">Login</Link>}
      {role === 'customer' && <><Link to="/book">Book Parcel</Link><Link to="/my-parcels">My Parcels</Link></>}
      {role === 'agent' && <Link to="/agent">Agent Panel</Link>}
      {token && (
        <button onClick={() => { logout(); navigate('/'); }}>Logout ({customer?.name})</button>
      )}
    </nav>
  );
}
