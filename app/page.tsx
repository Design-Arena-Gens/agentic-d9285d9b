import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Navigation */}
      <nav className={styles.nav}>
        <div className={styles.navContainer}>
          <div className={styles.logo}>
            <span className={styles.logoText}>Talent Tensor</span>
          </div>
          <div className={styles.navLinks}>
            <a href="#about" className={styles.navLink}>About</a>
            <a href="#community" className={styles.navLink}>Community</a>
            <a href="#join" className={styles.navLink}>Join</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}>
          <div className={styles.gridOverlay}></div>
          <div className={styles.gradient1}></div>
          <div className={styles.gradient2}></div>
        </div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            A community of professionals
            <br />
            <span className={styles.heroTitleAccent}>shaping the future of AI</span>
          </h1>
          <p className={styles.heroDescription}>
            Connect with top talent, share insights, and build the next generation of AI solutions together.
          </p>
          <div className={styles.heroButtons}>
            <button className={styles.primaryButton}>Join the Community</button>
            <button className={styles.secondaryButton}>Learn More</button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className={styles.featuresContainer}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🤝</div>
            <h3 className={styles.featureTitle}>Collaborate</h3>
            <p className={styles.featureDescription}>
              Work with talented professionals on cutting-edge AI projects and research.
            </p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🚀</div>
            <h3 className={styles.featureTitle}>Innovate</h3>
            <p className={styles.featureDescription}>
              Push the boundaries of what's possible with AI technology and applications.
            </p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🌟</div>
            <h3 className={styles.featureTitle}>Grow</h3>
            <p className={styles.featureDescription}>
              Expand your skills and network within a thriving community of AI experts.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className={styles.about}>
        <div className={styles.aboutContent}>
          <h2 className={styles.sectionTitle}>Building the Future Together</h2>
          <p className={styles.aboutText}>
            Talent Tensor is more than just a community—it's a movement of passionate individuals
            dedicated to advancing artificial intelligence. We bring together researchers, engineers,
            designers, and entrepreneurs who share a common vision: to create AI that benefits humanity.
          </p>
          <p className={styles.aboutText}>
            Whether you're working on machine learning models, building AI-powered products, or
            exploring the ethical implications of AI, you'll find your place here.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.stats}>
        <div className={styles.statsContainer}>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>10K+</div>
            <div className={styles.statLabel}>Members</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>500+</div>
            <div className={styles.statLabel}>Projects</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>50+</div>
            <div className={styles.statLabel}>Countries</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Ready to Join?</h2>
          <p className={styles.ctaDescription}>
            Be part of a community that's shaping the future of AI.
          </p>
          <button className={styles.ctaButton}>Get Started</button>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <h4 className={styles.footerTitle}>Talent Tensor</h4>
            <p className={styles.footerText}>
              A community of professionals shaping the future of AI
            </p>
          </div>
          <div className={styles.footerSection}>
            <h4 className={styles.footerTitle}>Links</h4>
            <a href="#" className={styles.footerLink}>About</a>
            <a href="#" className={styles.footerLink}>Community</a>
            <a href="#" className={styles.footerLink}>Resources</a>
          </div>
          <div className={styles.footerSection}>
            <h4 className={styles.footerTitle}>Connect</h4>
            <a href="#" className={styles.footerLink}>Twitter</a>
            <a href="#" className={styles.footerLink}>LinkedIn</a>
            <a href="#" className={styles.footerLink}>GitHub</a>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>© 2024 Talent Tensor. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
