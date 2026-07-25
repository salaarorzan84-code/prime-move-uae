import { Helmet } from "react-helmet-async";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Whatsapp from "./components/Whatsapp";

function App() {
  return (
    <>
      <Helmet>
        <title>Prime Move UAE | Professional Movers in Dubai</title>

        <meta
          name="description"
          content="Prime Move UAE provides home moving, apartment moving, villa moving, office relocation, packing and storage services across Dubai and UAE."
        />

        <meta
          name="keywords"
          content="Prime Move UAE, Movers Dubai, Home Moving UAE, Villa Moving Dubai, Office Relocation UAE, Packing Services Dubai"
        />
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

export default App;