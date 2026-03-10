export default function IFrames() {
  return (
    <div><h4>iFrames</h4>
      <div className='card p-3'>
        <p><strong>Frame One</strong></p>
        <iframe src='about:blank' width='100%' height='200'
          title='Frame One' className='border mb-4' />
        <p><strong>Frame Two</strong></p>
        <iframe src='http://localhost:5000' width='100%' height='200'
          title='Frame Two' className='border' />
      </div>
    </div>
  );
}