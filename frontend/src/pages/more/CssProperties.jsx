import { useState } from 'react';

export default function CssProperties() {
  const [tab, setTab] = useState('buttons');
  const [alerts, setAlerts] = useState(['success','info','warning','danger']);
  return (
    <div><h4>Css Properties</h4>
      <div className='card p-3'>
        <ul className='nav nav-tabs mb-3'>
          {['Links','Labels','Buttons','Alerts','Progress Bars'].map((t,i) => {
            const k = t.toLowerCase().replace(' ','');
            return (
              <li key={i} className='nav-item'>
                <button className={`nav-link ${tab===k?'active':''}`}
                  onClick={() => setTab(k)}>{t}</button>
              </li>
            );
          })}
        </ul>
        {tab === 'buttons' && (
          <div className='d-flex gap-2 flex-wrap'>
            <button className='btn btn-default border'>Default</button>
            <button className='btn btn-primary'>Primary</button>
            <button className='btn btn-success'>Success</button>
            <button className='btn btn-warning'>Warning</button>
            <button className='btn btn-danger'>Danger</button>
          </div>
        )}
        {tab === 'alerts' && (
          <div>
            {alerts.map(a => (
              <div key={a}
                className={`alert alert-${a} d-flex justify-content-between`}>
                <span>
                  <strong>{a.charAt(0).toUpperCase()+a.slice(1)}!</strong>{' '}
                  Indicates a {a} or positive action.
                </span>
                <button className='btn-close'
                  onClick={() => setAlerts(alerts.filter(x=>x!==a))} />
              </div>
            ))}
          </div>
        )}
        {tab === 'progressbars' && (
          <div>
            {[['success',70],['info',40],['warning',65],['danger',80]].map(
              ([color, val]) => (
              <div key={color} className='progress mb-2' style={{ height: 25 }}>
                <div className={`progress-bar bg-${color}`}
                  style={{ width: `${val}%` }}></div>
              </div>
            ))}
          </div>
        )}
        {tab === 'links' && (
          <div className='d-flex gap-3'>
            <a href='#' className='text-primary'>Primary Link</a>
            <a href='#' className='text-danger'>Danger Link</a>
            <a href='#' className='text-success'>Success Link</a>
          </div>
        )}
        {tab === 'labels' && (
          <div className='d-flex gap-2 flex-wrap'>
            {['primary','success','warning','danger','info'].map(c => (
              <span key={c} className={`badge bg-${c}`}>{c}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}