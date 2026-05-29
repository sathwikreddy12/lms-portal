import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Play, Star, Users, BookOpen, Award, CheckCircle, Zap, ChevronRight } from 'lucide-react'
import styles from './LandingPage.module.css'

const STATS = [
  { value: '50K+', label: 'Active Learners', icon: Users },
  { value: '1,200+', label: 'Expert Courses', icon: BookOpen },
  { value: '98%', label: 'Completion Rate', icon: Award },
]

const FEATURES = [
  {
    title: 'Live Interactive Sessions',
    desc: 'Join real-time classes with industry experts. Ask questions, get instant feedback, and collaborate with peers.',
    color: '#4f8ef7',
  },
  {
    title: 'AI-Powered Learning Paths',
    desc: 'Personalized curriculum that adapts to your pace, strengths, and career goals automatically.',
    color: '#a78bfa',
  },
  {
    title: 'Project-Based Certificates',
    desc: 'Earn credentials by completing real-world projects that you can showcase in your portfolio.',
    color: '#34d399',
  },
  {
    title: 'Progress Analytics',
    desc: 'Deep insights into your learning patterns, time spent, quiz performance, and skill growth.',
    color: '#fbbf24',
  },
]

const COURSES = [
  { title: 'Full-Stack Web Development', cat: 'Engineering', students: 3200, rating: 4.9, duration: '24 hrs', level: 'Intermediate', color: '#4f8ef7' },
  { title: 'Data Science & ML Fundamentals', cat: 'Data', students: 2800, rating: 4.8, duration: '32 hrs', level: 'Beginner', color: '#a78bfa' },
  { title: 'UI/UX Design Mastery', cat: 'Design', students: 1900, rating: 4.9, duration: '18 hrs', level: 'Beginner', color: '#34d399' },
  { title: 'Cloud Architecture (AWS)', cat: 'DevOps', students: 1500, rating: 4.7, duration: '28 hrs', level: 'Advanced', color: '#fbbf24' },
  { title: 'Product Management 101', cat: 'Business', students: 2100, rating: 4.8, duration: '14 hrs', level: 'Beginner', color: '#f87171' },
  { title: 'Cybersecurity Essentials', cat: 'Security', students: 1200, rating: 4.7, duration: '20 hrs', level: 'Intermediate', color: '#fb923c' },
]

export default function LandingPage({ onLogin }) {
  return (
    <div className={styles.page}>
      {/* ── Navbar ── */}
      <header className={styles.navbar}>
        <div className={styles.navLogo}>
          <div className={styles.navLogoMark}><Zap size={18} strokeWidth={2.5} /></div>
          {/* CLIENT LOGO HERE */}
          <span className={styles.navLogoText}>EduFlow</span>
        </div>
        <nav className={styles.navLinks}>
          <a href="#features">Features</a>
          <a href="#courses">Courses</a>
          <a href="#pricing">Pricing</a>
        </nav>
        <div className={styles.navActions}>
          <Link to="/login" className={styles.navLogin} onClick={onLogin}>Log In</Link>
          <button className={styles.navCta} onClick={onLogin}>Start Free <ArrowRight size={15} /></button>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <div className={styles.blob1} />
          <div className={styles.blob2} />
          <div className={styles.grid} />
        </div>
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}><span>✦</span> New: AI Study Assistant is live</div>
          <h1 className={styles.heroTitle}>
            Learn. Build.<br />
            <span className={styles.heroGradient}>Get Hired.</span>
          </h1>
          <p className={styles.heroSub}>
            The modern learning platform for professionals and students who want real skills, not just certificates. 1,200+ expert-led courses.
          </p>
          <div className={styles.heroCtas}>
            <button className={styles.ctaPrimary} onClick={onLogin}>
              Explore Courses <ArrowRight size={16} />
            </button>
            <button className={styles.ctaSecondary}>
              <span className={styles.playBtn}><Play size={14} fill="white" /></span>
              Watch Demo
            </button>
          </div>
          <div className={styles.heroStats}>
            {STATS.map(({ value, label, icon: Icon }) => (
              <div key={label} className={styles.stat}>
                <span className={styles.statVal}>{value}</span>
                <span className={styles.statLabel}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hero visual */}
        <div className={styles.heroVisual}>
          <div className={styles.heroCard}>
            <div className={styles.hcHeader}>
              <div className={styles.hcAvatar}>
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=hero1" alt="" />
              </div>
              <div>
                <div className={styles.hcName}>Alex Johnson</div>
                <div className={styles.hcRole}>Full-Stack Developer</div>
              </div>
              <div className={styles.hcBadge}>Pro</div>
            </div>
            <div className={styles.hcProgress}>
              <div className={styles.hcProgressLabel}>
                <span>React Advanced</span><span>78%</span>
              </div>
              <div className={styles.hcBar}><div className={styles.hcFill} style={{ width: '78%' }} /></div>
            </div>
            <div className={styles.hcLessons}>
              {['Hooks Deep Dive', 'Context API', 'Performance'].map((l, i) => (
                <div key={l} className={`${styles.hcLesson} ${i < 2 ? styles.done : ''}`}>
                  <CheckCircle size={14} />
                  <span>{l}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.floatCard1}>
            <Star size={14} fill="#fbbf24" color="#fbbf24" />
            <span><strong>4.9</strong> avg rating</span>
          </div>
          <div className={styles.floatCard2}>
            🎓 <span>Sarah completed <strong>Python Basics</strong></span>
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <div className={styles.statsBar}>
        {STATS.map(({ value, label }) => (
          <div key={label} className={styles.statsBarItem}>
            <span className={styles.statsBarVal}>{value}</span>
            <span className={styles.statsBarLabel}>{label}</span>
          </div>
        ))}
      </div>

      {/* ── Features ── */}
      <section id="features" className={styles.section}>
        <div className={styles.sectionHeader}>
          <div className={styles.tag}>Why EduFlow?</div>
          <h2>Everything you need to master new skills</h2>
          <p>Built for the way modern professionals actually learn — fast, focused, and results-driven.</p>
        </div>
        <div className={styles.featGrid}>
          {FEATURES.map(({ title, desc, color }) => (
            <div key={title} className={styles.featCard} style={{ '--card-accent': color }}>
              <div className={styles.featDot} />
              <h3>{title}</h3>
              <p>{desc}</p>
              <div className={styles.featLearn}>
                Learn more <ChevronRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Courses ── */}
      <section id="courses" className={styles.section}>
        <div className={styles.sectionHeader}>
          <div className={styles.tag}>Catalog</div>
          <h2>Top Courses This Month</h2>
          <p>Taught by industry practitioners. Updated every quarter.</p>
        </div>
        <div className={styles.courseGrid}>
          {COURSES.map(({ title, cat, students, rating, duration, level, color }) => (
            <div key={title} className={styles.courseCard}>
              <div className={styles.courseBanner} style={{ background: `linear-gradient(135deg, ${color}22, ${color}11)`, borderBottom: `1px solid ${color}33` }}>
                <span className={styles.courseCat} style={{ color, background: `${color}18` }}>{cat}</span>
                <span className={styles.courseLevel}>{level}</span>
              </div>
              <div className={styles.courseBody}>
                <h4>{title}</h4>
                <div className={styles.courseMeta}>
                  <span><Star size={12} fill="#fbbf24" color="#fbbf24" /> {rating}</span>
                  <span><Users size={12} /> {students.toLocaleString()}</span>
                  <span>⏱ {duration}</span>
                </div>
              </div>
              <button className={styles.courseEnroll} onClick={onLogin} style={{ '--c': color }}>
                Enroll Now <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className={styles.ctaBanner}>
        <div className={styles.ctaBannerBg} />
        <div className={styles.ctaBannerContent}>
          <h2>Ready to level up your career?</h2>
          <p>Join 50,000+ learners. Cancel anytime.</p>
          <button className={styles.ctaPrimary} onClick={onLogin}>
            Get Started Free <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className={styles.footer}>
        <div className={styles.footerLogo}>
          <div className={styles.navLogoMark}><Zap size={16} strokeWidth={2.5} /></div>
          <span className={styles.navLogoText}>EduFlow</span>
        </div>
        <p className={styles.footerCopy}>© {new Date().getFullYear()} EduFlow LMS. All rights reserved.</p>
      </footer>
    </div>
  )
}
