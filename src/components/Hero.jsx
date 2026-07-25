import heroImage from "../assets/images/truck.jpg";

function Hero() {
  const handleBookMove = () => {
    const contactSection = document.getElementById("contact");

    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  const handleCallNow = () => {
    window.location.href = "tel:+9710558972840";
  };

  return (
    <section className="hero" id="home">
      <div className="hero-left">
        <span className="hero-tag">
          ⭐ #1 Moving Company in UAE
        </span>

        <h1>
          Professional Moving <br />
          & Shifting Services <br />
          Across UAE
        </h1>

        <p>
          We provide safe, fast and affordable home, villa,
          apartment and office moving services across all Emirates.
          Our expert team ensures a smooth and stress-free moving
          experience.
        </p>

        <div className="hero-buttons">
          <button
            className="hero-btn"
            onClick={handleBookMove}
          >
            📦 Book Your Move
          </button>

          <button
            className="call-btn"
            onClick={handleCallNow}
          >
            📞 Call Now
          </button>
        </div>
      </div>

      <div className="hero-right">
        <img src={heroImage} alt="Moving Truck" />
      </div>
    </section>
  );
}

export default Hero;