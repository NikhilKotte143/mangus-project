import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <nav className='d-flex justify-content-between align-items-center px-3 py-2'
         style={{ background: '#4a90a4', color: 'white' }}>
      <strong>Magnus</strong>
      <button className='btn btn-sm btn-outline-light'
        onClick={handleLogout}>&#x2192; Logout</button>
    </nav>
  );
}