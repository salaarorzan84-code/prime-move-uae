import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company */}
        <div className="footer-box">
          <h2>Prime Move UAE</h2>

          <p>
            Professional Moving & Packing Company in UAE.
            Safe, Fast and Affordable Home, Villa,
            Apartment and Office Relocation Services.
          </p>

          <div className="footer-social">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaWhatsapp /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-box">
          <h3>Quick Links</h3>

          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Gallery</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-box">
          <h3>Our Services</h3>

          <ul>
            <li><a href="#">Home Moving</a></li>
            <li><a href="#">Office Relocation</a></li>
            <li><a href="#">Villa Moving</a></li>
            <li><a href="#">Packing Services</a></li>
            <li><a href="#">Storage Solutions</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-box">
          <h3>Contact Us</h3>

          <p>📍 Dubai, UAE</p>
          <p>📞 +971 50 123 4567</p>
          <p>✉ info@primemoveuae.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2025 Prime Move UAE | All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;