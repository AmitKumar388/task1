import "./Project.css";

const projects = [
  {
    title: "Consultation",
    desc: "Expert advice for property investment.",
    img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa",
  },
  {
    title: "Design",
    desc: "Modern architecture & interiors.",
    img: "https://images.unsplash.com/photo-1501183638710-841dd1904471",
  },
  {
    title: "Marketing",
    desc: "Sell faster with better strategies.",
    img: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
  },
  {
    title: "Consultation & Marketing",
    desc: "End-to-end real estate solutions.",
    img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914",
  },
];

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>Our Projects</h2>
      <p className="subtitle">
        We help clients achieve top value for their properties
      </p>

      <div className="project-grid">
        {projects.map((p, i) => (
          <div className="project-card" key={i}>
            <img src={p.img} alt={p.title} />
            <div className="project-content">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <button>Read More</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
