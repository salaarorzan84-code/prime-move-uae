function Navbar() {
  return (
    <nav className="navbar">

      <h2 className="logo">
        Prime Move UAE
      </h2>

      <ul className="nav-links">

        <li>
          <a href="#home">Home</a>
        </li>

        <li>
          <a href="#about">About</a>
        </li>

        <li>
          <a href="#services">Services</a>
        </li>

        <li>
          <a href="#gallery">Gallery</a>
        </li>

        <li>
          <a href="#contact">Contact</a>
        </li>

      </ul>

      <a href="#contact">
        <button className="quote-btn">
          Get Free Quote
        </button>
      </a>

    </nav>
  );
}

export default Navbar;