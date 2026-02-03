import './index.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">


        <div className="footer-logo">
          <img
            src="https://res.cloudinary.com/deyy8phci/image/upload/v1770026536/Screenshot_2024-01-06_152819-removebg-preview_2_x5voda.png"
            alt="LabourLink logo"
          />
        </div>


        <div className="footer-links">

          <div className="footer-column">
            <h4>Company</h4>
            <p>About</p>
            <p>Careers</p>
            <p>Mobile</p>
          </div>

          <div className="footer-column">
            <h4>Contact</h4>
            <p>Help / FAQ</p>
            <p>Press</p>
            <p>Affiliates</p>
          </div>

          <div className="footer-column">
            <h4>More</h4>
            <p>Airline fees</p>
            <p>Airline</p>
            <p>Low fare tips</p>
          </div>

        </div>

        <div className="footer-app">
          <h4>Discover our app</h4>

          <div className="app-buttons">
            <img
              src="https://res.cloudinary.com/deyy8phci/image/upload/v1770110103/Discover_uzkcps.png"
              alt="Discover"
            />
          </div>
        </div>

      </div>
      <div className='footer-line'>
        <p className='footer-p'>All rights reserved@labourlink</p>
    </div>
    </footer>

  )
}

export default Footer
