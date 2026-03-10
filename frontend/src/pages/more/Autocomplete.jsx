import { useState } from 'react';

const TAGS = ['JavaScript','React','Node.js','MySQL','MongoDB','Python',
              'AWS','DevOps','Java','Spring Boot','Angular','Vue.js'];

export default function Autocomplete() {
  const [tab, setTab] = useState('single');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState([]);
  const filtered = TAGS.filter(t =>
    t.toLowerCase().includes(query.toLowerCase()) && !selected.includes(t));

  return (
    <div><h4>Autocomplete</h4>
      <div className='card p-3'>
        <ul className='nav nav-tabs mb-3'>
          {['single','multiple'].map(t => (
            <li key={t} className='nav-item'>
              <button className={`nav-link ${tab===t?'active':''}`}
                onClick={() => setTab(t)}>
                {t==='single' ? 'Single Values' : 'Multiple Values'}
              </button>
            </li>
          ))}
        </ul>
        <label>Tags:</label>
        <div className='border rounded p-2' style={{ minHeight: 40 }}>
          {selected.map(s => (
            <span key={s} className='badge bg-primary me-1'>
              {s}
              <button className='btn btn-sm p-0 ms-1 text-white'
                onClick={() => setSelected(selected.filter(x=>x!==s))}>×</button>
            </span>
          ))}
          <input className='border-0 outline-none' value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder='Type to search...' />
        </div>
        {query && filtered.length > 0 && (
          <ul className='list-group mt-1'>
            {filtered.map(t => (
              <li key={t} className='list-group-item list-group-item-action'
                style={{cursor:'pointer'}}
                onClick={() => { setSelected([...selected, t]); setQuery(''); }}>
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}