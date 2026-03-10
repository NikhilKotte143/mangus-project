export default function Home() {
  return (
    <div>
      <h3 className='text-center'>Welcome to JALA Academy</h3>
      <p className='text-center text-muted'>The world's best up-skilling academy</p>
      <hr />
      <p className='text-center'>
        Do you want to learn Selenium/cucumber Automation completely with
        Practical Scenarios in 7 Days?
      </p>
      <div className='card p-3 mb-3'>
        <p>You learn Everything by doing projects if you are very serious
           to get a software job in 90 days{' '}
          <a href='http://jalatechnologies.com'>http://jalatechnologies.com</a>
        </p>
      </div>
      <div className='alert' style={{ background: 'yellow' }}>
        If you are a working professional, Up-skill with JALA Academy Job
        Guarantee Programs to keep your Job secure for 10 Years
      </div>
    </div>
  );
}