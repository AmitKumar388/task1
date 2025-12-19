import "./HappyClients.css";

const clients = [
  {
    name: "John Smith",
    role: "CEO, FinCorp",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review: "Amazing service and professional team."
  },
  {
    name: "Shilpa Kapoor",
    role: "Marketing Head",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review: "They helped grow our business fast."
  },
  {
    name: "Mary Freeman",
    role: "Founder, StartupX",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    review: "Highly recommended for branding."
  }
];

export default function HappyClients() {
  return (
    <section className="clients-section" id="clients">
      <h2>Happy Clients</h2>

      <div className="clients-grid">
        {clients.map((c, i) => (
          <div className="client-card" key={i}>
            <img src={c.image} alt={c.name} />
            <p className="review">"{c.review}"</p>
            <h4>{c.name}</h4>
            <span>{c.role}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
