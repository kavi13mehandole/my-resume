import resume from "../assets/kavi_resume.pdf"

function Hero() {
    return (
        <section className="hero">
            <h1>Hi, I'm Kavita</h1>

            <h2>Senior Software Engineer</h2>

            <p>
                Angular | .NET | Dwolla | Plaid
                HTML/CSS | Payments | React
            </p>

            <div className="hero-buttons">
                <a
                    href={resume} download
                    className="download-btn"
                >
                    Download Resume
                </a>

                <a
                    href={resume} target="_blank"
                    className="contact-btn"
                >
                    View Resume
                </a>
            </div>
           
        </section>
    );
}

export default Hero;