export default function Hero() {
  return (
    <section className="hero">
      {/* Left content */}
      <div className="hero-content">
        <p className="hero-badge">Web Developer</p>
        <h1 className="hero-title">
          Hi, I'm <span className="highlight">Shad Anwar</span>
        </h1>
        <p className="hero-subtitle">
          Crafting Innovative Web Experiences with the{" "}
          <span className="highlight">MERN Stack</span>
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">View My Work</a>
          <a href="#contact" className="btn-outline">Contact Me</a>
        </div>
      </div>

      {/* Right image */}
      <div className="hero-image">
        <img src="/images/shad.jpg" alt="Shad Anwar" />
      </div>
    </section>
  );
}
