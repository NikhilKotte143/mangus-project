import { useState } from 'react';

export default function Links() {
  const [tab, setTab] = useState('working');
  const tabs = ['Working Links', 'Broken Links', 'Image Links', 'Status Codes'];
  const keys = ['working', 'broken', 'image', 'status'];
  return (
    <div><h4>Links</h4>
      <div className='card p-3'>
        <ul className='nav nav-tabs mb-3'>
          {tabs.map((t,i) => (
            <li key={i} className='nav-item'>
              <button className={`nav-link ${tab===keys[i]?'active':''}`}
                onClick={() => setTab(keys[i])}>{t}</button>
            </li>
          ))}
        </ul>
        {tab === 'working' && (
          <div className='text-center'>
            <a href='#' className='me-3 text-danger'>Link 1</a>
            <a href='#' className='me-3 text-primary'>Link 2</a>
            <a href='#' className='text-success'>Link 3</a>
          </div>
        )}
        {tab === 'broken' && (
          <div className='text-center'>
            <a href='/broken1' className='me-3'>Broken Link 1</a>
            <a href='/broken2'>Broken Link 2</a>
          </div>
        )}
        {tab === 'image' && (
          <div className='text-center d-flex justify-content-center gap-3'>
            <a href='https://google.com' target='_blank' rel='noreferrer'>
              <img src='https://www.google.com/favicon.ico'
                alt='Google' width={60} height={60} />
            </a>
            <a href='https://linkedin.com' target='_blank' rel='noreferrer'>
              <img src='https://www.linkedin.com/favicon.ico'
                alt='LinkedIn' width={60} height={60} />
            </a>
          </div>
        )}
        {tab === 'status' && (
          <div>
            <p>200 - OK (Success)</p>
            <p>404 - Not Found</p>
            <p>500 - Internal Server Error</p>
          </div>
        )}
      </div>
    </div>
  );
}