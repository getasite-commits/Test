const { useMemo } = React;

const featuredCourses = [
  {
    title: 'UPSC Foundation',
    price: '₹35,000',
    img: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1000&q=80',
    desc: 'Comprehensive 1-year program covering Prelims + Mains with weekly mentorship.'
  },
  {
    title: 'GS Mains Advance',
    price: '₹18,500',
    img: 'https://images.unsplash.com/photo-1455885666463-9d6f67b0b1a8?auto=format&fit=crop&w=1000&q=80',
    desc: 'Structured mains answer-writing drills, evaluation, and strategic feedback loops.'
  },
  {
    title: 'Optional Mastery',
    price: '₹27,999',
    img: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1000&q=80',
    desc: 'Deep optional subject coverage with PYQ-driven classroom strategy.'
  },
  {
    title: 'Ethics & Essay',
    price: '₹8,999',
    img: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1000&q=80',
    desc: 'Case-study frameworks and essay blueprints for high-scoring answers.'
  }
];

const wallOfFame = [
  { name: 'Aryan Sharma', detail: 'AIR 12, UPSC CSE 2023' },
  { name: 'Ishita Singh', detail: 'AIR 46, UPSC CSE 2023' },
  { name: 'Kabir Malhotra', detail: 'AIR 92, UPSC CSE 2022' }
];

function App() {
  const featureList = useMemo(
    () => [
      'Expert Mentorship',
      'Updated Materials',
      'Performance Analytics',
      'Proven Track Record'
    ],
    []
  );

  return (
    <>
      <header className="nav-wrap">
        <div className="container nav">
          <div className="brand">SOMP</div>
          <nav>
            <a href="#">Home</a>
            <a href="#">Courses</a>
            <a href="#">Student Corner</a>
            <a href="#">Resources</a>
            <a href="#">Contact</a>
          </nav>
          <button className="btn small">Enroll Now</button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-inner">
            <p className="pill">1500+ Success Stories since inception</p>
            <h1>Master the UPSC With Structured Guidance</h1>
            <p className="subtext">
              Join 6,000+ successful aspirants who transformed their preparation with personalized
              mentorship and a disciplined roadmap.
            </p>
            <div className="hero-actions">
              <button className="btn">View All Programs</button>
              <button className="btn ghost">Download Syllabus</button>
            </div>
          </div>
        </section>

        <section className="section container">
          <div className="section-title-row">
            <h2>Our Featured Courses</h2>
            <button className="text-btn">Explore All →</button>
          </div>

          <div className="featured-layout">
            <div className="course-grid">
              {featuredCourses.map((item) => (
                <article className="card" key={item.title}>
                  <img src={item.img} alt={item.title} />
                  <div className="card-content">
                    <div className="course-head">
                      <h3>{item.title}</h3>
                      <span>{item.price}</span>
                    </div>
                    <p>{item.desc}</p>
                    <button className="outline-btn">Learn More</button>
                  </div>
                </article>
              ))}
            </div>

            <aside className="fame-panel">
              <h3>Our Wall of Fame</h3>
              {wallOfFame.map((topper) => (
                <div className="fame-item" key={topper.name}>
                  <div className="avatar">👤</div>
                  <div>
                    <strong>{topper.name}</strong>
                    <p>{topper.detail}</p>
                  </div>
                </div>
              ))}
              <button className="outline-btn invert">View All Toppers</button>
            </aside>
          </div>
        </section>

        <section className="section light">
          <div className="container">
            <h2 className="center">Why SOMP Coaching?</h2>
            <div className="feature-grid">
              {featureList.map((feature) => (
                <article className="feature-card" key={feature}>
                  <div className="feature-banner" />
                  <h3>{feature}</h3>
                  <p>
                    Carefully designed learning systems to help aspirants stay consistent and score
                    better.
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section container">
          <h2 className="center">Video Insights &amp; Lectures</h2>
          <div className="video-grid">
            {[1, 2, 3].map((n) => (
              <div className="video-card" key={n}>
                <button>▶</button>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <div className="brand">SOMP</div>
            <p>Empowering aspirants with structure, strategy, and guidance.</p>
          </div>
          <div>
            <h4>Programs</h4>
            <p>Foundation 2026</p>
            <p>GS Mains</p>
            <p>Interview Guidance</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <p>About</p>
            <p>Courses</p>
            <p>Contact</p>
          </div>
        </div>
      </footer>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
