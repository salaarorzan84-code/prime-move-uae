import truck from "../assets/images/truck.jpg";
import office from "../assets/images/office-moving.jpg";
import villa from "../assets/images/villa-moving.jpg";
import packing from "../assets/images/packing.jpg";
import furniture from "../assets/images/furniture.jpg";
import storage from "../assets/images/storage.jpg";
import home from "../assets/images/home-moving.jpg";
import apartment from "../assets/images/apartment.jpg";

function Gallery() {
  const images = [
    {
      image: truck,
      title: "Truck Moving",
    },
    {
      image: office,
      title: "Office Relocation",
    },
    {
      image: villa,
      title: "Villa Moving",
    },
    {
      image: packing,
      title: "Packing Services",
    },
    {
      image: furniture,
      title: "Furniture Moving",
    },
    {
      image: storage,
      title: "Storage Solutions",
    },
    {
      image: home,
      title: "Home Moving",
    },
    {
      image: apartment,
      title: "Apartment Moving",
    },
  ];

  return (
    <section className="gallery-section" id="gallery">
      <div className="container">
        <span className="section-subtitle">OUR GALLERY</span>

        <h2 className="section-title">
          Our Moving Projects
        </h2>

        <p className="section-description">
          Explore some of our successful home, office, villa and furniture
          moving projects completed across the UAE.
        </p>

        <div className="gallery-grid">
          {images.map((item, index) => (
            <div className="gallery-card" key={index}>
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;