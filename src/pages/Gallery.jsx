import { Helmet } from "react-helmet-async";

import Navbar from "../components/Navbar";
import Gallery from "../components/Gallery";
import Footer from "../components/Footer";

function GalleryPage() {
  return (
    <>
      <Helmet>
        <title>
          Gallery | Prime Move UAE | Our Moving Projects
        </title>

        <meta
          name="description"
          content="Explore the Prime Move UAE gallery featuring home moving, office relocation, villa moving, apartment shifting, packing and furniture moving projects completed across Dubai and all UAE."
        />

        <meta
          name="keywords"
          content="Prime Move UAE Gallery, Movers Dubai Gallery, Home Moving Photos UAE, Office Relocation Images, Villa Moving UAE, Packers and Movers Gallery"
        />

        <meta name="author" content="Prime Move UAE" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Prime Move UAE | Moving Gallery"
        />

        <meta
          property="og:description"
          content="View our completed moving, packing and relocation projects across the UAE."
        />

        <meta property="og:type" content="website" />

        <meta
          property="og:image"
          content="/src/assets/images/gallery1.jpg"
        />

        <meta property="og:site_name" content="Prime Move UAE" />
      </Helmet>

      <Navbar />
      <Gallery />
      <Footer />
    </>
  );
}

export default GalleryPage;