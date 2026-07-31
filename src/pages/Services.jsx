import { Helmet } from "react-helmet-async";

import Navbar from "../components/Navbar";
import Services from "../components/Services";
import Footer from "../components/Footer";

function ServicesPage() {
  return (
    <>
      <Helmet>
        <title>
          Our Services | Prime Move UAE | Home, Office & Villa Moving
        </title>

        <meta
          name="description"
          content="Prime Move UAE offers professional home moving, office relocation, villa moving, apartment moving, packing, furniture moving and storage services across Dubai, Abu Dhabi, Sharjah and all UAE."
        />

        <meta
          name="keywords"
          content="Moving Services UAE, Home Moving Dubai, Office Relocation UAE, Villa Moving Dubai, Apartment Movers UAE, Packing Services UAE, Furniture Movers UAE, Storage Services UAE"
        />

        <meta name="author" content="Prime Move UAE" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Prime Move UAE | Professional Moving Services"
        />

        <meta
          property="og:description"
          content="Professional Home, Villa, Apartment, Office Moving, Packing and Storage Services Across UAE."
        />

        <meta property="og:type" content="website" />

        <meta
          property="og:image"
          content="/src/assets/images/home-moving.jpg"
        />

        <meta property="og:site_name" content="Prime Move UAE" />
      </Helmet>

      <Navbar />
      <Services />
      <Footer />
    </>
  );
}

export default ServicesPage;