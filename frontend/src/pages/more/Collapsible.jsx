import { useState } from 'react';

const items = [
  { title: 'Know your goals and Prioritize Wisely',
    body: 'What are your priorities for the day? Make a list of your priorities and plan your day. The tasks of the day must be outlined with the most important and urgent ones on top.' },
  { title: 'Be focused and Eliminate Distractions',
    body: 'Focus on one task at a time. Eliminate all distractions, including social media, emails, and unnecessary meetings.' },
  { title: 'Chose the right mentor to Succeed in career',
    body: 'A good mentor can guide you through challenges, share experiences, and help you grow faster in your career.' },
];

export default function Collapsible() {
  const [open, setOpen] = useState([0]);
  const toggle = (i) => setOpen(prev =>
    prev.includes(i) ? prev.filter(x=>x!==i) : [...prev, i]);
  return (
    <div><h4>Collapsible Content</h4>
      <div className='card p-3'>
        {items.map((item, i) => (
          <div key={i} className='mb-2'>
            <div className='d-flex justify-content-between align-items-center
              p-3 rounded text-white' style={{ background: '#4a90a4', cursor:'pointer' }}
              onClick={() => toggle(i)}>
              <span>{item.title}</span>
              <span>{open.includes(i) ? '−' : '+'}</span>
            </div>
            {open.includes(i) && (
              <div className='border p-3'>{item.body}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}