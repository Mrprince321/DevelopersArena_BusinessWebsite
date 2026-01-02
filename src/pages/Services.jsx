const services = [
  {
    title: "Web Development",
    icon: "💻",
    desc: "Modern React apps with clean architecture and best practices.",
  },
  {
    title: "UI / UX Design",
    icon: "🎨",
    desc: "Beautiful, accessible, and user-focused interfaces.",
  },
  {
    title: "Performance Optimization",
    icon: "⚡",
    desc: "Fast load times, smooth interactions, and optimized builds.",
  },
];

export default function Services() {
  return (
    <>
      <section className="page-hero fade-in">
        <h1>Our Services</h1>
        <p>What we do best for our clients</p>
      </section>

      <section className="section">
        <div className="grid">
          {services.map((service, index) => (
            <div
              key={index}
              className={`card service-card interactive ${
                index === 0
                  ? "slide-left"
                  : index === 2
                  ? "slide-right"
                  : "fade-in"
              }`}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
