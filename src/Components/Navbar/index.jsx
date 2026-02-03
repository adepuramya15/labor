import './index.css'

const Navbar = () => {
  return (
    <nav className="navbar">
      <img
        src="https://res.cloudinary.com/deyy8phci/image/upload/v1770026536/Screenshot_2024-01-06_152819-removebg-preview_2_x5voda.png"
        alt="logo"
        className="logo"
      />
      <div className="nav-actions">
  <div className="nav-pages">
    <p>Home</p>
    <p>About</p>
    <p>Contacts</p>
  </div>

  <div className="nav-auth">
    <p>Login</p>
    <button className="signup-btn">Sign up</button>
    <p className="lang">EN ⌄</p>
  </div>
</div>
    </nav>
  )
}
export default Navbar
