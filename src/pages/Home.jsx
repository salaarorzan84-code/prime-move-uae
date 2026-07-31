import { Helmet } from "react-helmet-async";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Whatsapp from "../components/Whatsapp";

function Home() {
  return (
    <>
      <Helmet>
        <title>Prime Move UAE | Professional Movers & Packers in UAE</title>

        <meta
          name="description"
          content="Prime Move UAE provides professional home moving, office relocation, villa moving, apartment moving, packing and storage services across Dubai, Abu Dhabi, Sharjah and all Emirates."
        />

        <meta
          name="keywords"
          content="Prime Move UAE, Movers UAE, Packers UAE, Home Moving Dubai, Villa Moving UAE, Office Relocation UAE, Apartment Moving Dubai, Storage Services UAE"
        />

        <meta name="author" content="Prime Move UAE" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Prime Move UAE | Professional Movers & Packers in UAE"
        />

        <meta
          property="og:description"
          content="Safe, Fast & Affordable Home, Villa, Apartment and Office Moving Services Across UAE."
        />

        <meta property="og:type" content="website" />

        <meta
          property="og:image"
          content="/src/assets/images/truck.jpg"
        />

        <meta property="og:site_name" content="Prime Move UAE" />
      </Helmet>

      <Navbar />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Contact />
      <Footer />
      <Whatsapp />
    </>
  );
}

export default Home;