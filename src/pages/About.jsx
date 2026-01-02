export default function About() {
  return (
    <>
      <section className="page-hero fade-in">
        <h1>About Us</h1>
        <p>Who we are & what we believe in</p>
      </section>

      <section className="section fade-in about">
        <p>
          We are a frontend-focused team passionate about building scalable,
          accessible, and high-performance web applications using modern
          technologies like React and advanced CSS.
        </p>

        <div className="stats">
          <div className="fade-in">
            <h2>15+</h2>
            <span>Projects Delivered</span>
          </div>
          <div className="fade-in">
            <h2>100%</h2>
            <span>Client Satisfaction</span>
          </div>
          <div className="fade-in">
            <h2>Fast</h2>
            <span>Delivery</span>
          </div>
        </div>
      </section>
    </>
  );
}
