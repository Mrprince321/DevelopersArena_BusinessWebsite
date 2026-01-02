import { useState } from "react";

const projects = [
  {
    name: "Business Website",
    tech: "React • UI • Responsive",
    category: "react",
  },
  {
    name: "Student Management App",
    tech: "CRUD • Dashboard",
    category: "app",
  },
  {
    name: "Personal Portfolio",
    tech: "Branding • Animations",
    category: "ui",
  },
];

export default function Portfolio() {
  const [filter, setFilter] = useState("all");

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <>
      <section className="page-hero fade-in">
        <h1>Our Work</h1>
        <p>Some projects we are proud of</p>
      </section>

      <section className="section fade-in">
        {/* FILTER BUTTONS */}
        <div className="filter-bar">
          {["all", "react", "ui", "app"].map((item) => (
            <button
              key={item}
              className={`filter-btn ${filter === item ? "active" : ""}`}
              onClick={() => setFilter(item)}
            >
              {item.toUpperCase()}
            </button>
          ))}
        </div>

        {/* PROJECT GRID */}
        <div className="grid">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className={`card portfolio-card ${
                index % 2 === 0 ? "slide-left" : "slide-right"
              }`}
            >
              <h3>{project.name}</h3>
              <span className="tag">{project.tech}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
