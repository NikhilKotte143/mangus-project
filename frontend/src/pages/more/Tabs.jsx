import { useState } from 'react';

export default function Tabs() {
  const [tab, setTab] = useState(0);
  const tabs = ['Plan to Succeed', 'UnLearning', 'Ways of Unlearning'];
  const content = [
    'Congratulations! You are in the best place to learn technologies for JOB. Please strictly follow the plan for the first 45 days to see the unbelievable results.',
    'You must UNLEARN to LEARN new things every day as technologies are changing faster than ever.',
    'Ways of UnLearning: Practice daily, embrace challenges, seek feedback, and stay curious about new technologies.',
  ];
  return (
    <div><h4>Tabs</h4>
      <div className='card p-3'>
        <ul className='nav nav-tabs mb-3'>
          {tabs.map((t,i) => (
            <li key={i} className='nav-item'>
              <button className={`nav-link ${tab===i?'active':''}`}
                onClick={() => setTab(i)}>{t}</button>
            </li>
          ))}
        </ul>
        <p>{content[tab]}</p>
      </div>
    </div>
  );
}