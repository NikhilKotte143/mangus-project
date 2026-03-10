import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

export default function Images() {
  const { token } = useAuth();
  const [images, setImages] = useState([]);
  const [fileName, setFileName] = useState('');
  const [file, setFile] = useState(null);
  const fileRef = useRef();

  const fetchImages = async () => {
    const res = await axios.get('http://localhost:5000/api/images',
      { headers: { Authorization: `Bearer ${token}` } });
    setImages(res.data);
  };
  useEffect(() => { fetchImages(); }, []);

  const handleUpload = async () => {
    if (!file) return alert('Select a file first');
    const fd = new FormData();
    fd.append('image', file);
    fd.append('file_name', fileName || file.name);
    await axios.post('http://localhost:5000/api/images/upload', fd,
      { headers: { Authorization: `Bearer ${token}` } });
    setFile(null); setFileName(''); fileRef.current.value = '';
    fetchImages();
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/images/${id}`,
      { headers: { Authorization: `Bearer ${token}` } });
    fetchImages();
  };

  return (
    <div>
      <h4>Uploading/Downloading Image</h4>
      <div className='card p-3 mb-3'>
        <div className='row align-items-end'>
          <div className='col-md-5'>
            <label>Select File:</label>
            <input ref={fileRef} type='file' className='form-control'
              onChange={e => setFile(e.target.files[0])} />
          </div>
          <div className='col-md-5'>
            <label>File Name:</label>
            <input className='form-control' value={fileName}
              onChange={e => setFileName(e.target.value)} placeholder='File Name' />
          </div>
          <div className='col-md-2'>
            <button className='btn btn-success w-100'
              onClick={handleUpload}>Upload</button>
          </div>
        </div>
      </div>
      <h6>List Of Images:</h6>
      <div className='row'>
        {images.map(img => (
          <div key={img.id} className='col-md-3 mb-3'>
            <div className='card'>
              <div className='card-header d-flex justify-content-between'>
                <small>{img.file_name}</small>
                <button className='btn btn-sm text-danger p-0'
                  onClick={() => handleDelete(img.id)}>&#10006;</button>
              </div>
              <img src={`http://localhost:5000/uploads/${img.file_path}`}
                className='card-img-bottom' alt={img.file_name}
                style={{ height: 150, objectFit: 'cover' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}