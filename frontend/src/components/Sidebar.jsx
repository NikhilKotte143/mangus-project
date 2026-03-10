import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const [empOpen, setEmpOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const location = useLocation();

  const activeStyle = { background: '#2c3e50', color: 'white' };
  const isActive = (path) => location.pathname === path;

  return (
    <div style={{ width: 220, background: '#2d3748', color: 'white', minHeight: '100vh' }}>
      <div className='p-3 border-bottom border-secondary'>
        <div className='d-flex align-items-center gap-2'>
          <div className='rounded-circle bg-secondary d-flex align-items-center
               justify-content-center' style={{ width: 40, height: 40 }}>
            <span>&#128100;</span>
          </div>
          <div>
            <div className='fw-bold small'>Guest User</div>
            <div className='text-muted' style={{ fontSize: 11 }}>User</div>
          </div>
        </div>
      </div>
      <nav className='p-2'>
        <Link to='/' className='d-block p-2 text-white text-decoration-none
          rounded mb-1' style={isActive('/') ? activeStyle : {}}>
          &#127968; Home
        </Link>

        {/* Employee */}
        <div className='p-2 cursor-pointer d-flex justify-content-between
          rounded mb-1' onClick={() => setEmpOpen(!empOpen)}
          style={{ cursor: 'pointer' }}>
          <span>&#128101; Employee</span>
          <span>{empOpen ? '▾' : '▸'}</span>
        </div>
        {empOpen && (
          <div className='ps-3'>
            <Link to='/employee/create'
              className='d-block p-1 text-white text-decoration-none small
              rounded mb-1' style={isActive('/employee/create') ? activeStyle : {}}> 
              &#9998; Create
            </Link>
            <Link to='/employee/search'
              className='d-block p-1 text-white text-decoration-none small
              rounded mb-1' style={isActive('/employee/search') ? activeStyle : {}}>
              &#128269; Search
            </Link>
          </div>
        )}

        {/* More */}
        <div className='p-2 d-flex justify-content-between rounded mb-1'
          onClick={() => setMoreOpen(!moreOpen)} style={{ cursor: 'pointer' }}>
          <span>&#8801; More</span>
          <span>{moreOpen ? '▾' : '▸'}</span>
        </div>
        {moreOpen && (
          <div className='ps-3'>
            {[
              ['Multiple Tabs', '/more/tabs'],
              ['Menu', '/more/menu'],
              ['Autocomplete', '/more/autocomplete'],
              ['Collapsible Content', '/more/collapsible'],
              ['Images', '/more/images'],
              ['Slider', '/more/slider'],
              ['Tooltips', '/more/tooltips'],
              ['Popups', '/more/popups'],
              ['Links', '/more/links'],
              ['CSS Properties', '/more/css'],
              ['iFrames', '/more/iframes'],
            ].map(([label, path]) => (
              <Link key={path} to={path}
                className='d-block p-1 text-white text-decoration-none small rounded mb-1'
                style={isActive(path) ? activeStyle : {}}>
                {label}
              </Link>
            ))}
          </div>
        )}

        <Link to='#' className='d-block p-2 text-white text-decoration-none rounded'>
          &#9881; Settings
        </Link>
      </nav>
    </div>
  );
}