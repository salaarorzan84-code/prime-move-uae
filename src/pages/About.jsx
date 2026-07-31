import { Helmet } from "react-helmet-async";

import Navbar from "../components/Navbar";
import About from "../components/About";
import Footer from "../components/Footer";

function AboutPage() {
  return (
    <>
      <Helmet>
        <title>
          About Us | Prime Move UAE | Professional Movers & Packers
        </title>

        <meta
          name="description"
          content="Learn more about Prime Move UAE. We provide professional home moving, office relocation, villa moving, apartment moving, packing and storage services across Dubai, Abu Dhabi, Sharjah and all Emirates."
        />

        <meta
          name="keywords"
          content="About Prime Move UAE, UAE Movers, Packers UAE, Home Movers Dubai, Office Movers UAE, Villa Movers Dubai"
        />

        <meta name="author" content="Prime Move UAE" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="About Prime Move UAE"
        />

        <meta
          property="og:description"
          content="Professional Home, Office, Villa and Apartment Moving Company Across UAE."
        />

        <meta property="og:type" content="website" />

        <meta
          property="og:image"
          content="/src/assets/images/about.jpg"
        />

        <meta property="og:site_name" content="Prime Move UAE" />
      </Helmet>

      <Navbar />
      <About />
      <Footer />
    </>
  );
}

export default AboutPage;