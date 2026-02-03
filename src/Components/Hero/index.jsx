import './index.css'

const Hero = () => {
  return (
    <div className="hero-container">
      <div className="hero-left">
        <h1>
          LabourLink Unleashes Your Potential
        </h1>

        <p className='hero-paragraph'>
          At LabourLink, we believe in the power of connecting hardworking individuals  
          with meaningful opportunities.
          Our platform is dedicated to empowering laborers by providing a central hub where
          they can discover a wide range of job opportunities, connect
          with employers, and take the next step in their careers.
        </p>

        <button className="get-started-btn">Get Started</button>
      </div>

      <div className="hero-right">
        <img
          src="https://res.cloudinary.com/deyy8phci/image/upload/v1770027750/lol-removebg-preview_1_w8nvfn.png"
          alt="hero"
        />
      </div>
      
    </div>


  )
}


export default Hero
