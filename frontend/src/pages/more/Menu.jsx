import { useState } from 'react';

export default function Menu() {
  const [tab, setTab] = useState('single');
  const [selected, setSelected] = useState('');
  const items = ['Testing', 'Java', '.Net', 'Data Base'];
  return (
    <div><h4>Menu</h4>
      <div className='card p-3'>
        <ul className='nav nav-tabs mb-3'>
          {['single','sub'].map(t => (
            <li key={t} className='nav-item'>
              <button className={`nav-link ${tab===t?'active':''}`}
                onClick={() => setTab(t)}>
                {t==='single' ? 'Single Menus' : 'Sub Menus'}
              </button>
            </li>
          ))}
        </ul>
        <div className='row'>
          <div className='col-md-4'>
            {items.map(item => (
              <button key={item}
                className={`btn w-100 mb-1 ${selected===item
                  ? 'btn-secondary' : 'btn-primary'}`}
                onClick={() => setSelected(item)}>{item}</button>
            ))}
          </div>
          <div className='col-md-8'>
            {selected &&
              <p>You Have Selected <strong>{selected}</strong> Menu Option.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}