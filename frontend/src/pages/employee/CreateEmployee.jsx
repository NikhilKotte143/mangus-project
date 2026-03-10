import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

const SKILLS = ['AWS','DevOps','Full Stack Developer','Middleware',
                 'QA-Automation','WebServices'];

const COUNTRIES = { India: ['Hyderabad','Mumbai','Delhi','Bangalore','Kurnool'],
                     'Sri Lanka': ['Colombo','Vavuniya'] };

export default function CreateEmployee() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    first_name: '', last_name: '', email: '', mobile_no: '',
    date_of_birth: '', gender: 'Male', address: '',
    country: '', city: '', other_city: '', skills: []
  });

  useEffect(() => {
    if (isEdit) {
      axios.get(`http://localhost:5000/api/employees/${id}`,
        { headers: { Authorization: `Bearer ${token}` } })
        .then(r => {
          const d = r.data;
          setForm({ ...d, skills: typeof d.skills === 'string'
            ? JSON.parse(d.skills) : d.skills || [] });
        });
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSkill = (skill) => {
    setForm(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const handleSave = async () => {
    try {
      const headers = { Authorization: `Bearer ${token}` };
      if (isEdit) {
        await axios.put(`http://localhost:5000/api/employees/${id}`, form, { headers });
      } else {
        await axios.post('http://localhost:5000/api/employees', form, { headers });
      }
      navigate('/employee/search');
    } catch (err) {
      alert(err.response?.data?.message || 'Save failed');
    }
  };

  return (
    <div>
      <div className='d-flex justify-content-between align-items-center mb-3'>
        <h4>Employee <span className='text-muted fs-6'>{isEdit?'Edit':'Create'}</span></h4>
        <span className='text-muted small'>Home &gt; Employee &gt; {isEdit?'Edit':'Create'}</span>
      </div>
      <div className='card p-4'>
        <h6 className='border-bottom pb-2 mb-3'>Employee Details</h6>
        <div className='row mb-3'>
          <div className='col-md-4'>
            <label>First Name</label>
            <input className='form-control' name='first_name'
              value={form.first_name} onChange={handleChange} />
          </div>
          <div className='col-md-4'>
            <label>Last Name</label>
            <input className='form-control' name='last_name'
              value={form.last_name} onChange={handleChange} />
          </div>
          <div className='col-md-4'>
            <label>Email</label>
            <input className='form-control' name='email'
              value={form.email} onChange={handleChange} />
          </div>
        </div>
        <div className='row mb-3'>
          <div className='col-md-4'>
            <label>Mobile Number</label>
            <input className='form-control' name='mobile_no'
              value={form.mobile_no} onChange={handleChange} />
          </div>
          <div className='col-md-4'>
            <label>Date Of Birth</label>
            <input type='date' className='form-control' name='date_of_birth'
              value={form.date_of_birth} onChange={handleChange} />
          </div>
          <div className='col-md-4 d-flex align-items-end gap-3'>
            <span>Gender:</span>
            {['Male','Female'].map(g => (
              <label key={g} className='me-2'>
                <input type='radio' name='gender' value={g}
                  checked={form.gender === g} onChange={handleChange} /> {g}
              </label>
            ))}
          </div>
        </div>
        <div className='mb-3'>
          <label>Address</label>
          <textarea className='form-control' name='address' rows={3}
            value={form.address} onChange={handleChange} />
        </div>
        <div className='row mb-3'>
          <div className='col-md-4'>
            <label>Country</label>
            <select className='form-select' name='country'
              value={form.country} onChange={handleChange}>
              <option value=''>--Select Country--</option>
              {Object.keys(COUNTRIES).map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className='col-md-4'>
            <label>City</label>
            <select className='form-select' name='city'
              value={form.city} onChange={handleChange}>
              <option value=''>--Select City--</option>
              {(COUNTRIES[form.country] || []).map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className='col-md-4 d-flex align-items-end'>
            <label><input type='checkbox' className='me-1' /> Other City</label>
          </div>
        </div>
        <div className='mb-4'>
          <h6>Skills</h6>
          <div className='row'>
            {SKILLS.map(s => (
              <div className='col-md-3 mb-2' key={s}>
                <label>
                  <input type='checkbox' className='me-1'
                    checked={form.skills.includes(s)}
                    onChange={() => handleSkill(s)} />
                  {s}
                </label>
              </div>
            ))}
          </div>
        </div>
        <div className='d-flex justify-content-end gap-2'>
          <button className='btn btn-success' onClick={handleSave}>Save</button>
          <button className='btn btn-danger'
            onClick={() => navigate('/employee/search')}>Cancel</button>
        </div>
      </div>
    </div>
  );
}