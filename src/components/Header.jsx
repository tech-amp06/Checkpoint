import './Header.css'

const Header = () => {
  return (
    <div className="header">
      <div className="logo">
        <h1 style={{ fontFamily: 'Playfair Display' }} className='m-0 text-3xl font-bold'>Placeholder</h1>
      </div>

      <div className="tabs">
        <div className="tab">Career</div>
        <div className="tab">Tasks</div>
        <div className="tab">Saved</div>
        <div className="tab">Your Space</div>
      </div>

      <div className="profile-options">
        <button className="btn btn-secondary font-bold ml-2 text-sm">Signup</button>
        <button className="btn btn-primary font-bold ml-2 text-sm">Login</button>
      </div>
    </div>
  )
}

export default Header