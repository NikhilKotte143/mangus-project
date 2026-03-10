import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function Layout() {
  return (
    <div className='d-flex' style={{ minHeight: '100vh' }}>
      <Sidebar />
      <div className='flex-grow-1 d-flex flex-column'>
        <Navbar />
        <main className='flex-grow-1 p-4' style={{ background: '#f0f2f5' }}>
          <Outlet />
        </main>
        <footer className='text-center py-2 text-muted small border-top'>
          Copyright &copy; 2026{' '}
          <a href='#' className='text-primary'>JALA Technologies</a>.
          All rights reserved.
        </footer>
      </div>
    </div>
  );
}