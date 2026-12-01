function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">YOUR COMMUNITY. YOUR VOICE.</p>

          <h1>
            Connect with your community.
            <span> Share. Engage. Grow.</span>
          </h1>

          <p className="hero-description">
            MtaaConnect brings people together to share ideas, connect with
            others, and build stronger communities through meaningful
            conversations.
          </p>

          <div className="hero-buttons">
            <a href="/register" className="primary-btn">
              Join Our Community
            </a>

            <a href="/login" className="secondary-btn">
              Sign In
            </a>
          </div>
        </div>
      </section>

      <section className="features">
        <h2>What You Can Do</h2>

        <div className="features-grid">
          <article className="feature-card">
            <h3>Connect</h3>
            <p>
              Create your profile and connect with people in your community.
            </p>
          </article>

          <article className="feature-card">
            <h3>Share</h3>
            <p>
              Share your thoughts, experiences, ideas, and community updates.
            </p>
          </article>

          <article className="feature-card">
            <h3>Engage</h3>
            <p>
              Participate in conversations and interact with community posts.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default Home;