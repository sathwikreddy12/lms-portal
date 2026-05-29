import React, { useState } from 'react'
import { Search, SlidersHorizontal, Star, Users, Clock, BookOpen } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import s from '../components/shared.module.css'
import styles from './Courses.module.css'

const CATS = ['All', 'Engineering', 'Data', 'Design', 'Business', 'DevOps', 'Security']
const LEVELS = ['All Levels', 'Beginner', 'Intermediate', 'Advanced']

const ALL_COURSES = [
  { id:1, title:'Full-Stack Web Development', cat:'Engineering', instructor:'Mark Chen', students:3200, rating:4.9, duration:'24h', level:'Intermediate', color:'#4f8ef7', lessons:48, desc:'Master HTML, CSS, JS, React, Node.js and databases to build complete web applications.' },
  { id:2, title:'Data Science & ML Fundamentals', cat:'Data', instructor:'Dr. Priya Nair', students:2800, rating:4.8, duration:'32h', level:'Beginner', color:'#a78bfa', lessons:62, desc:'Learn Python, statistics, pandas, scikit-learn and build your first ML models.' },
  { id:3, title:'UI/UX Design Mastery', cat:'Design', instructor:'Sofia Rivera', students:1900, rating:4.9, duration:'18h', level:'Beginner', color:'#34d399', lessons:36, desc:'Design stunning interfaces using Figma, master UX research and prototyping.' },
  { id:4, title:'Cloud Architecture (AWS)', cat:'DevOps', instructor:'James Park', students:1500, rating:4.7, duration:'28h', level:'Advanced', color:'#fbbf24', lessons:54, desc:'Design scalable, resilient systems on AWS. Covers EC2, S3, Lambda, RDS and more.' },
  { id:5, title:'Product Management 101', cat:'Business', instructor:'Aisha Okonkwo', students:2100, rating:4.8, duration:'14h', level:'Beginner', color:'#f87171', lessons:28, desc:'Learn the entire product lifecycle from ideation to launch and iteration.' },
  { id:6, title:'Cybersecurity Essentials', cat:'Security', instructor:'Lars Nielsen', students:1200, rating:4.7, duration:'20h', level:'Intermediate', color:'#fb923c', lessons:40, desc:'Understand threats, vulnerabilities, and defensive security practices for modern apps.' },
  { id:7, title:'React & TypeScript Pro', cat:'Engineering', instructor:'Yuki Tanaka', students:1800, rating:4.9, duration:'22h', level:'Intermediate', color:'#4f8ef7', lessons:44, desc:'Advanced React patterns, TypeScript generics, custom hooks, and performance tuning.' },
  { id:8, title:'SQL & Database Design', cat:'Data', instructor:'Maria Santos', students:2200, rating:4.8, duration:'16h', level:'Beginner', color:'#a78bfa', lessons:32, desc:'Master relational databases, complex queries, indexing and normalization.' },
  { id:9, title:'Brand Strategy & Identity', cat:'Design', instructor:'Chris Adeyemi', students:890, rating:4.6, duration:'12h', level:'Beginner', color:'#34d399', lessons:24, desc:'Create cohesive brand identities from research to visual language and guidelines.' },
]

export default function Courses() {
  const [cat, setCat] = useState('All')
  const [level, setLevel] = useState('All Levels')
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const filtered = ALL_COURSES.filter(c =>
    (cat === 'All' || c.cat === cat) &&
    (level === 'All Levels' || c.level === level) &&
    (c.title.toLowerCase().includes(search.toLowerCase()) || c.instructor.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div>
      <div className={`${s.pageHeader} fade-up`}>
        <h1>Course Catalog</h1>
        <p>{ALL_COURSES.length} expert-led courses across all disciplines</p>
      </div>

      {/* Filters */}
      <div className={`${styles.filters} fade-up fade-up-1`}>
        <div className={styles.searchBox}>
          <Search size={16} />
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search courses or instructors…" />
        </div>
        <div className={styles.catTabs}>
          {CATS.map(c => (
            <button key={c} className={`${styles.catTab} ${cat===c?styles.active:''}`} onClick={()=>setCat(c)}>{c}</button>
          ))}
        </div>
        <select className={styles.select} value={level} onChange={e=>setLevel(e.target.value)}>
          {LEVELS.map(l => <option key={l}>{l}</option>)}
        </select>
      </div>

      <p className={styles.resultCount}>{filtered.length} courses found</p>

      <div className={`${styles.grid} fade-up fade-up-2`}>
        {filtered.map(({ id, title, cat, instructor, students, rating, duration, level, color, lessons, desc }) => (
          <div key={id} className={styles.card} onClick={() => navigate(`/courses/${id}`)}>
            <div className={styles.cardTop} style={{ background: `linear-gradient(135deg, ${color}22, ${color}08)`, borderBottom: `1px solid ${color}22` }}>
              <div className={styles.cardTopLeft}>
                <span className={styles.catBadge} style={{ color, background: `${color}18` }}>{cat}</span>
                <span className={styles.levelBadge}>{level}</span>
              </div>
              <div className={styles.lessonCount}><BookOpen size={13} />{lessons} lessons</div>
            </div>
            <div className={styles.cardBody}>
              <h3>{title}</h3>
              <p className={styles.desc}>{desc}</p>
              <div className={styles.instructor}>
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${instructor}`} alt="" />
                <span>{instructor}</span>
              </div>
            </div>
            <div className={styles.cardFooter}>
              <span><Star size={12} fill="#fbbf24" color="#fbbf24" /> {rating}</span>
              <span><Users size={12} /> {students.toLocaleString()}</span>
              <span><Clock size={12} /> {duration}</span>
              <button className={styles.enrollBtn} style={{ '--c': color }}
                onClick={e=>{e.stopPropagation(); navigate(`/courses/${id}`)}}>
                Enroll
              </button>
            </div>
          </div>
        ))}
      </div>
      {filtered.length === 0 && (
        <div className={s.emptyState}>
          <h3>No courses match your filters</h3>
          <p>Try adjusting your search or category</p>
        </div>
      )}
    </div>
  )
}
