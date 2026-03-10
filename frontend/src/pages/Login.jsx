import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login',
        { email, password });
      login(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className='min-vh-100 d-flex align-items-center'
         style={{ background: '#e0e5ec' }}>
      <div className='container'>
        <h2 className='text-center mb-1'>JALA Academy</h2>
        <p className='text-center text-muted mb-3'>
          Email: training@jalaacademy.com | Password: jobprogram
        </p>
        <div className='row justify-content-center'>
          <div className='col-md-5'>
            <div className='card shadow p-4'>
              <h5 className='text-center mb-3'>Sign in</h5>
              {error && <div className='alert alert-danger'>{error}</div>}
              <input type='email' className='form-control mb-2'
                placeholder='Email or Mobile No'
                value={email} onChange={e => setEmail(e.target.value)} />
              <input type='password' className='form-control mb-3'
                placeholder='Password'
                value={password} onChange={e => setPassword(e.target.value)} />
              <button className='btn btn-primary float-end mb-3'
                onClick={handleSubmit}>Sign In</button>
              <hr />
              <button className='btn btn-secondary w-100'>Forgot Password</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}