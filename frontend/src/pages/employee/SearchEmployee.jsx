import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

export default function SearchEmployee() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [employees, setEmployees] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchEmployees = async (pg = 1) => {
    const res = await axios.get('http://localhost:5000/api/employees/search', {
      headers: { Authorization: `Bearer ${token}` },
      params: { name, mobile_no: mobile, page: pg, limit: 10 }
    });
    setEmployees(res.data.data);
    setTotalPages(res.data.totalPages);
    setPage(pg);
  };

  useEffect(() => { fetchEmployees(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this employee?')) return;
    await axios.delete(`http://localhost:5000/api/employees/${id}`,
      { headers: { Authorization: `Bearer ${token}` } });
    fetchEmployees(page);
  };

  return (
    <div>
      <div className='d-flex justify-content-between align-items-center mb-3'>
        <h4>Employee <span className='text-muted fs-6'>Search</span></h4>
        <button className='btn btn-success btn-sm'
          onClick={() => navigate('/employee/create')}>Add Employee</button>
      </div>
      <div className='card p-4 mb-3'>
        <div className='row g-2 align-items-end'>
          <div className='col-md-4'>
            <label>Name</label>
            <input className='form-control' value={name}
              onChange={e => setName(e.target.value)} placeholder='Employee Name' />
          </div>
          <div className='col-md-4'>
            <label>Mobile No</label>
            <input className='form-control' value={mobile}
              onChange={e => setMobile(e.target.value)} placeholder='Mobile No' />
          </div>
          <div className='col-auto'>
            <button className='btn btn-success me-1'
              onClick={() => fetchEmployees(1)}>Search</button>
            <button className='btn btn-danger'
              onClick={() => { setName(''); setMobile(''); fetchEmployees(1); }}>
              Clear
            </button>
          </div>
        </div>
      </div>
      <div className='card'>
        <table className='table table-striped mb-0'>
          <thead className='table-light'>
            <tr>
              <th>First Name</th><th>Last Name</th><th>Mobile No</th>
              <th>Email Id</th><th>Gender</th><th>Birth Date</th>
              <th>Country</th><th>City</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(emp => (
              <tr key={emp.id}>
                <td>{emp.first_name}</td>
                <td>{emp.last_name}</td>
                <td>{emp.mobile_no}</td>
                <td>{emp.email}</td>
                <td>{emp.gender === 'Male' ? '&#9794;' : '&#9792;'} {emp.gender}</td>
                <td>{emp.date_of_birth?.substring(0,10)}</td>
                <td>{emp.country}</td>
                <td>{emp.city}</td>
                <td>
                  <button className='btn btn-success btn-sm me-1'
                    onClick={() => navigate(`/employee/edit/${emp.id}`)}>Edit</button>
                  <button className='btn btn-danger btn-sm'
                    onClick={() => handleDelete(emp.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className='d-flex justify-content-end p-2 gap-1'>
          <button className='btn btn-sm btn-outline-secondary'
            onClick={() => fetchEmployees(1)}>First</button>
          <button className='btn btn-sm btn-outline-secondary'
            disabled={page<=1} onClick={() => fetchEmployees(page-1)}>Previous</button>
          <span className='btn btn-sm btn-outline-secondary'
            style={{cursor:'default'}}>{page} of {totalPages} Pages</span>
          <button className='btn btn-sm btn-outline-secondary'
            disabled={page>=totalPages} onClick={() => fetchEmployees(page+1)}>Next</button>
          <button className='btn btn-sm btn-outline-secondary'
            onClick={() => fetchEmployees(totalPages)}>Last</button>
        </div>
      </div>
    </div>
  );
}