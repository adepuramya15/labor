import './index.css'

const AboutSection = () => {
    return (
        <div className="about-container">
            <div className="about-left">
                <img
                    src="https://res.cloudinary.com/deyy8phci/image/upload/v1770030244/WhatsApp_Image_2024-01-06_at_16.14_1_gegzpf.png"
                    alt="about"
                />
            </div>
            <div className="about-right">
                <h2>Who Are We?</h2>

                <p>
                    Welcome to LaborLink – your premier connection point for contractors and skilled
                    laborers.At LaborLink, we're reshaping the construction industry by simplifying and enhancing the way contractors find the right talent,
                    and laborers discover rewarding job opportunities.
                    We're the bridge between demand and supply, committed to efficiency, transparency, and fostering mutually beneficial collaborations.
                    Join LaborLink today and revolutionize your construction experience!
                </p>
                <div className="read-more-container">
                    <span className="read-more-text">Read more</span>
                    <img
                        src="https://res.cloudinary.com/deyy8phci/image/upload/v1770030769/Rectangle_6_iftjzb.png"
                        alt="read-more"
                        className="read-more-box"
                    />
                </div>

            </div>

        </div>
    )
}

export default AboutSection
