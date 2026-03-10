import { useState } from 'react';

export default function Tooltips() {
  const [show, setShow] = useState(false);
  return (
    <div><h4>Tooltip</h4>
      <div className='card p-3 text-center' style={{ minHeight: 200 }}>
        <div className='position-relative d-inline-block mx-auto'
          onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
          <button className='btn btn-primary'>
            Check the Tooltip Before You Click.
          </button>
          {show && (
            <div className='position-absolute bg-dark text-white px-2 py-1 rounded'
              style={{ top: '110%', left: '50%', transform: 'translateX(-50%)',
                       whiteSpace: 'nowrap', zIndex: 100 }}>
              Thank you for being here!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}