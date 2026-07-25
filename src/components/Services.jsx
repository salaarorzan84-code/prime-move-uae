import homeImg from "../assets/images/home-moving.jpg";
import officeImg from "../assets/images/office-moving.jpg";
import villaImg from "../assets/images/villa-moving.jpg";
import packingImg from "../assets/images/packing.jpg";
import furnitureImg from "../assets/images/furniture.jpg";
import storageImg from "../assets/images/storage.jpg";

function Services() {

  const services = [
    {
      title: "Home Moving",
      image: homeImg,
      text: "Professional home moving services with safe packing and secure transportation across UAE.",
    },
    {
      title: "Office Relocation",
      image: officeImg,
      text: "Fast and efficient office relocation with minimum business downtime.",
    },
    {
      title: "Villa Moving",
      image: villaImg,
      text: "Premium villa moving service handled carefully by experienced movers.",
    },
    {
      title: "Packing Services",
      image: packingImg,
      text: "High-quality packing materials to keep your belongings completely safe.",
    },
    {
      title: "Furniture Moving",
      image: furnitureImg,
      text: "Secure loading, transport and unloading of all furniture types.",
    },
    {
      title: "Storage Solutions",
      image: storageImg,
      text: "Safe warehouse storage for both short-term and long-term requirements.",
    },
  ];

  return (
    <section className="services" id="services">

      <span className="service-tag">
        OUR SERVICES
      </span>

      <h2>
        Moving Services We Offer
      </h2>

      <p className="service-text">
        Reliable, Safe & Professional Moving Solutions Across UAE
      </p>

      <div className="service-grid">

        {services.map((service, index) => (

          <div className="service-card" key={index}>

            <img src={service.image} alt={service.title} />

            <div className="service-content">

              <h3>{service.title}</h3>

              <p>{service.text}</p>

              <button>
                Learn More
              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Services;