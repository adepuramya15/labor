import './index.css'

const cardsData = [
  {
    id: 1,
    image: 'https://res.cloudinary.com/deyy8phci/image/upload/v1770100190/WhatsApp_Image_2024-01-06_at_16.16_1_lyh3aw.png', 
    title: 'Connecting',
    description:
      'Connect directly with employers, express your interest, and submit applications seamlessly. LabourLink simplifies the application process, making it easier for you to take the next step in your career.'
  },
  {
    id: 2,
    image: 'https://res.cloudinary.com/deyy8phci/image/upload/v1770100299/image-removebg-preview_2_1_ue9wgc.png',
    title: 'Connecting',
    description:
      'Connect directly with employers, express your interest, and submit applications seamlessly. LabourLink simplifies the application process, making it easier for you to take the next step in your career.'
  },
  {
    id: 3,
    image: 'https://res.cloudinary.com/deyy8phci/image/upload/v1770100400/image-removebg-preview_5_1_jzh8eh.png', 
    title: 'Connecting',
    description:
      'Connect directly with employers, express your interest, and submit applications seamlessly. LabourLink simplifies the application process, making it easier for you to take the next step in your career.'
  }
]

const ConnectingSection = () => {
  return (
    <div className="connecting-section">

      <div className="cards-container">
        {cardsData.map(card => (
          <div key={card.id} className="connect-card">

            <div className="card-image">
              <img src={card.image} alt="connecting" />
            </div>

            <div className="card-content">
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>

          </div>
        ))}
      </div>

      <div className="slider-dots">
        <span className="dot active"></span>
        <span className="dot"></span>
        <span className="dot"></span>
      </div>

    </div>
  )
}

export default ConnectingSection
