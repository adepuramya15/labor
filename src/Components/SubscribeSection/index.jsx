import './index.css'
import { MdOutlineEmail } from 'react-icons/md'

const SubscribeSection = () => {
  return (
    <div className="subscribe-wrapper">
      <div className="subscribe-card">
        <h2>Welcome to our Community</h2>

        <div className="subscribe-input-box">
          <div className="email-box">
            <div className="icon">
              <MdOutlineEmail />
            </div>

            <input
              type="email"
              placeholder="Your email"
            />
          </div>

          <button className="subscribe-btn">Subscribe</button>
        </div>
      </div>
    </div>
  )
}

export default SubscribeSection
