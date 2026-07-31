import aboutImage from "../assets/images/about.jpg";

function About() {
  return (
    <section className="about" id="about">
      {/* Left Side - Image */}
      <div className="about-image">
        <img src={aboutImage} alt="About Prime Move UAE" />
      </div>

      {/* Right Side - Content */}
      <div className="about-content">
        <span className="about-tag">ABOUT US</span>

        <h2>
          Trusted Moving Company
          <br />
          Across UAE
        </h2>

        <p>
          Prime Move UAE provides professional home, apartment, villa and
          office moving services across all Emirates. We ensure every move is
          safe, fast and completely stress-free.
        </p>

        <p>
          Our experienced team handles packing, loading, transportation and
          unloading with complete care, giving you a smooth moving experience
          from start to finish.
        </p>

        {/* Features */}
        <div className="about-features">
          <div className="feature-card">
            <h3>10+</h3>
            <p>Years Experience</p>
          </div>

          <div className="feature-card">
            <h3>5000+</h3>
            <p>Happy Customers</p>
          </div>

          <div className="feature-card">
            <h3>24/7</h3>
            <p>Customer Support</p>
          </div>

          <div className="feature-card">
            <h3>100%</h3>
            <p>Safe Moving</p>
          </div>
        </div>

        {/* Button */}
        <a href="#contact" className="about-btn">
          Learn More
        </a>
      </div>
    </section>
  );
}

export default About;