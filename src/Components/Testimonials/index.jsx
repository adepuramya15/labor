import './index.css'
import { FaFacebookF } from "react-icons/fa6";
import { IoLogoTwitter } from "react-icons/io";

const Testimonials = () => {
  return (
    <div className="testimonials-wrapper">

      <div className="testimonials-section">

        <div className="testimonials-left">
          <h2>Testimonials</h2>
          <p>
            “LaborLink has streamlined our hiring process and made finding
            skilled construction workers a breeze. The platform’s intuitive
            design and extensive pool of qualified laborers have saved us time
            and effort.”
          </p>

          <p>
            “LaborLink has been a game-changer for my career in construction.
            The variety of job opportunities and transparent hiring process
            make it my go-to resource.”
          </p>

          <p>
            “LaborLink is a reliable partner for our small construction
            business. The platform helps us compete with larger companies by
            connecting us with the right workforce.”
          </p>

          <div className="see-more">
            <span>See more</span>
            <div className="see-more-box"></div>
          </div>
        </div>

        <div className="testimonials-right">

          <div className="testimonial-card">
             
            <div className="card-top">
              <img src="https://res.cloudinary.com/deyy8phci/image/upload/v1770037983/handsome-attractive-young-man-dressed-light-blue-shirt-t-shirt-with-dark-hair-appealing-blue-eyes-looknig-smiling-broadly-demonstrating-white-teeth-being-happy-pleased_1_z733fb.png" 
              alt="profile" /> 
              <p className="name">Jason Norm</p>
            </div>
           
            <div className="card-bottom">
            
              <div className="social-icons">
                <div className="icon" style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }}>
                <FaFacebookF color='black'/>
                </div>
                <div className="icon"
    style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }}>
                <IoLogoTwitter color='black'/>

                </div>
              </div>
            </div>
          </div>

          <div className="testimonial-card middle">
            <div className="card-top">
              <img src="https://res.cloudinary.com/deyy8phci/image/upload/v1770037983/handsome-attractive-young-man-dressed-light-blue-shirt-t-shirt-with-dark-hair-appealing-blue-eyes-looknig-smiling-broadly-demonstrating-white-teeth-being-happy-pleased_1_z733fb.png" alt="profile" /> 
            <p className="name">Jason Norm</p>
            </div>
            <div className="card-bottom">
              {/* <p className="name">Jason Norm</p> */}
              <div className="social-icons" >
                <div className="icon" style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }}>
     <FaFacebookF color='black'/></div>
                <div className="icon" style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }}>
                <IoLogoTwitter color='black'/></div>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="card-top">
              <img src="https://res.cloudinary.com/deyy8phci/image/upload/v1770037983/handsome-attractive-young-man-dressed-light-blue-shirt-t-shirt-with-dark-hair-appealing-blue-eyes-looknig-smiling-broadly-demonstrating-white-teeth-being-happy-pleased_1_z733fb.png" alt="profile" /> 
            <p className="name">Jason Norm</p>
            </div>
            <div className="card-bottom">
              {/* <p className="name">Jason Norm</p> */}
              <div className="social-icons" >
                <div className="icon" style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }}>
     <FaFacebookF color='black'/></div>
                <div className="icon"style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }}>
                <IoLogoTwitter color='black'/> </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      <div className="illustration">
        <img src="https://res.cloudinary.com/deyy8phci/image/upload/v1770032221/image-removebg-preview_1_fn90iw.png" alt="illustration" />
      </div>

      <div className="news-update">
        <h2>Our News Update</h2>
        <p> <strong>
          Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Mauris in
          Mattis lorem. Ac Commodo Arcu. Sed Commodo Eros Augue. Aliquam
          pellentesque Ante Et.</strong>
        </p>
      </div>

    </div>
  )
}

export default Testimonials
