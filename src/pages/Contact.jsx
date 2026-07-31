import { Helmet } from "react-helmet-async";

import Navbar from "../components/Navbar";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

function ContactPage() {
  return (
    <>
      <Helmet>
        <title>
          Contact Us | Prime Move UAE | Get Free Moving Quote
        </title>

        <meta
          name="description"
          content="Contact Prime Move UAE for professional home moving, office relocation, villa moving, apartment shifting, packing and storage services across Dubai, Abu Dhabi, Sharjah and all UAE."
        />

        <meta
          name="keywords"
          content="Contact Prime Move UAE, Movers Dubai Contact, Packers UAE Contact, Free Moving Quote UAE, Home Movers Dubai"
        />

        <meta name="author" content="Prime Move UAE" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Contact Prime Move UAE"
        />

        <meta
          property="og:description"
          content="Get your free moving quotation today. Professional Movers & Packers Across UAE."
        />

        <meta property="og:type" content="website" />

        <meta
          property="og:image"
          content="/src/assets/images/contact.jpg"
        />

        <meta property="og:site_name" content="Prime Move UAE" />
      </Helmet>

      <Navbar />
      <Contact />
      <Footer />
    </>
  );
}

export default ContactPage;