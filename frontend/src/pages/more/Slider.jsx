import { useState } from 'react';

export default function Slider() {
  const [value, setValue] = useState(3);
  return (
    <div><h4>Slider</h4>
      <div className='card p-3'>
        <input type='range' min={1} max={100} value={value}
          onChange={e => setValue(e.target.value)}
          className='form-range' />
        <p>Current Slider Value: {value}</p>
      </div>
    </div>
  );
}