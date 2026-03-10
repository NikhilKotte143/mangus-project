import { useState } from 'react';

export default function Popups() {
  const [modal, setModal] = useState(false);

  return (
    <div><h4>Popup</h4>
      <div className='card p-3'>
        <div className='row g-2'>
          {[['Popup One', () => setModal(true)],
            ['Popup Two', () => setModal(true)],
            ['Popup Three', () => setModal(true)],
            ['Alert Box', () => alert('This is an alert!')],
            ['Confirm Box', () => window.confirm('Are you sure?')],
            ['Prompt Box', () => window.prompt('Enter your name:')],
          ].map(([label, action]) => (
            <div className='col-md-4' key={label}>
              <button className='btn btn-primary w-100'
                onClick={action}>{label}</button>
            </div>
          ))}
        </div>
      </div>
      {modal && (
        <div className='modal d-block' style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className='modal-dialog'>
            <div className='modal-content'>
              <div className='modal-header'>
                <h5 className='modal-title'>Popup Window</h5>
                <button className='btn-close' onClick={() => setModal(false)} />
              </div>
              <div className='modal-body'>This is an in-window popup!</div>
              <div className='modal-footer'>
                <button className='btn btn-secondary'
                  onClick={() => setModal(false)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}