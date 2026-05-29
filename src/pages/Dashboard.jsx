import React from 'react'
import { BookOpen, Clock, Award, TrendingUp, Play, ChevronRight, Calendar, CheckCircle, Circle } from 'lucide-react'
import { Link } from 'react-router-dom'
import s from '../components/shared.module.css'
import styles from './Dashboard.module.css'

const STATS = [
  { label: 'Enrolled Courses', value: '8', icon: BookOpen, color: '#4f8ef7', bg: 'rgba(79,142,247,0.12)' },
  { label: 'Hours Learned', value: '47', icon: Clock, color: '#34d399', bg: 'rgba(52,211,153,0.12)' },
  { label: 'Certificates', value: '3', icon: Award, color: '#a78bfa', bg: 'rgba(167,139,250,0.12)' },
  { label: 'Avg. Score', value: '91%', icon: TrendingUp, color: '#fbbf24', bg: 'rgba(251,191,36,0.12)' },
]

const IN_PROGRESS = [
  { title: 'Full-Stack Web Development', instructor: 'Mark Chen', progress: 65, color: '#4f8ef7', lastLesson: 'Node.js REST APIs' },
  { title: 'Data Science Fundamentals', instructor: 'Dr. Priya Nair', progress: 40, color: '#a78bfa', lastLesson: 'Pandas DataFrames' },
  { title: 'UI/UX Design Mastery', instructor: 'Sofia Rivera', progress: 82, color: '#34d399', lastLesson: 'Figma Auto Layout' },
]

const UPCOMING = [
  { title: 'Live Session: React Hooks', time: 'Today, 6:00 PM', type: 'Live' },
  { title: 'Assignment Due: SQL Queries', time: 'Tomorrow, 11:59 PM', type: 'Assignment' },
  { title: 'Quiz: CSS Fundamentals', time: 'Fri, 3:00 PM', type: 'Quiz' },
]

const RECENT_ACTIVITY = [
  { label: 'Completed "Async/Await in JS"', time: '2h ago', done: true },
  { label: 'Submitted Assignment #4', time: '5h ago', done: true },
  { label: 'Watched "SQL Joins" lecture', time: '1d ago', done: true },
  { label: 'Enrolled in Cloud Architecture', time: '2d ago', done: false },
]

export default function Dashboard() {
  return (
    <div>
      <div className={`${s.pageHeader} fade-up`}>
        <h1>Welcome back, Alex 👋</h1>
        <p>You're on a 7-day streak. Keep it up!</p>
      </div>

      {/* Stats */}
      <div className={`${s.statsRow} fade-up fade-up-1`}>
        {STATS.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className={s.statCard}>
            <div className={s.statIcon} style={{ background: bg }}>
              <Icon size={20} color={color} />
            </div>
            <div className={s.statInfo}>
              <div className={s.statVal} style={{ color }}>{value}</div>
              <div className={s.statLabel}>{label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.mainGrid}>
        {/* In Progress */}
        <div>
          <div className={`${s.card} fade-up fade-up-2`}>
            <div className={s.cardHeader}>
              <span className={s.cardTitle}>Continue Learning</span>
              <Link to="/my-learning" className={styles.seeAll}>See all <ChevronRight size={14} /></Link>
            </div>
            <div className={styles.courseList}>
              {IN_PROGRESS.map(({ title, instructor, progress, color, lastLesson }) => (
                <div key={title} className={styles.courseRow}>
                  <div className={styles.courseDot} style={{ background: `${color}22`, borderColor: `${color}44` }}>
                    <Play size={14} color={color} fill={color} />
                  </div>
                  <div className={styles.courseInfo}>
                    <div className={styles.courseTitle}>{title}</div>
                    <div className={styles.courseInstructor}>{instructor} · Last: {lastLesson}</div>
                    <div className={styles.courseProgressRow}>
                      <div className={s.progressBar} style={{ flex: 1 }}>
                        <div className={s.progressFill} style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${color}, ${color}99)` }} />
                      </div>
                      <span className={styles.pct} style={{ color }}>{progress}%</span>
                    </div>
                  </div>
                  <button className={styles.resumeBtn} style={{ '--c': color }}>Resume</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className={styles.rightCol}>
          {/* Upcoming */}
          <div className={`${s.card} fade-up fade-up-3`}>
            <div className={s.cardHeader}>
              <span className={s.cardTitle}>Upcoming</span>
              <Calendar size={16} color="var(--text-muted)" />
            </div>
            <div className={styles.upcomingList}>
              {UPCOMING.map(({ title, time, type }) => (
                <div key={title} className={styles.upcomingRow}>
                  <div className={styles.upcomingDot}
                    style={{ background: type==='Live'?'rgba(248,113,113,0.15)':type==='Assignment'?'rgba(251,191,36,0.15)':'rgba(79,142,247,0.15)',
                      color: type==='Live'?'var(--accent-red)':type==='Assignment'?'var(--accent-warn)':'var(--accent)' }}>
                    {type[0]}
                  </div>
                  <div>
                    <div className={styles.upcomingTitle}>{title}</div>
                    <div className={styles.upcomingTime}>{time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Activity */}
          <div className={`${s.card} fade-up fade-up-4`}>
            <div className={s.cardHeader}>
              <span className={s.cardTitle}>Recent Activity</span>
            </div>
            <div className={styles.activityList}>
              {RECENT_ACTIVITY.map(({ label, time, done }) => (
                <div key={label} className={styles.activityRow}>
                  {done
                    ? <CheckCircle size={16} color="var(--accent-3)" />
                    : <Circle size={16} color="var(--text-muted)" />
                  }
                  <div className={styles.activityInfo}>
                    <span className={styles.activityLabel}>{label}</span>
                    <span className={styles.activityTime}>{time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
