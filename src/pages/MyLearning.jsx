import React from 'react'
import { Play, CheckCircle, Award } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import s from '../components/shared.module.css'
import styles from './MyLearning.module.css'

const ENROLLED = [
  { id:1, title:'Full-Stack Web Development', instructor:'Mark Chen', progress:65, color:'#4f8ef7', total:48, done:31, status:'In Progress' },
  { id:2, title:'Data Science & ML Fundamentals', instructor:'Dr. Priya Nair', progress:40, color:'#a78bfa', total:62, done:25, status:'In Progress' },
  { id:3, title:'UI/UX Design Mastery', instructor:'Sofia Rivera', progress:82, color:'#34d399', total:36, done:30, status:'In Progress' },
  { id:4, title:'Product Management 101', instructor:'Aisha Okonkwo', progress:100, color:'#f87171', total:28, done:28, status:'Completed' },
  { id:5, title:'SQL & Database Design', instructor:'Maria Santos', progress:100, color:'#a78bfa', total:32, done:32, status:'Completed' },
]

export default function MyLearning() {
  const navigate = useNavigate()
  const inProgress = ENROLLED.filter(c=>c.status==='In Progress')
  const completed = ENROLLED.filter(c=>c.status==='Completed')

  return (
    <div>
      <div className={`${s.pageHeader} fade-up`}><h1>My Learning</h1><p>Track your enrolled courses and achievements</p></div>
      <div className={`${s.statsRow} fade-up fade-up-1`} style={{ gridTemplateColumns:'repeat(3,1fr)' }}>
        <div className={s.statCard}><div className={s.statIcon} style={{background:'rgba(79,142,247,0.12)'}}><Play size={20} color="#4f8ef7"/></div><div className={s.statInfo}><div className={s.statVal} style={{color:'#4f8ef7'}}>{inProgress.length}</div><div className={s.statLabel}>In Progress</div></div></div>
        <div className={s.statCard}><div className={s.statIcon} style={{background:'rgba(52,211,153,0.12)'}}><CheckCircle size={20} color="#34d399"/></div><div className={s.statInfo}><div className={s.statVal} style={{color:'#34d399'}}>{completed.length}</div><div className={s.statLabel}>Completed</div></div></div>
        <div className={s.statCard}><div className={s.statIcon} style={{background:'rgba(167,139,250,0.12)'}}><Award size={20} color="#a78bfa"/></div><div className={s.statInfo}><div className={s.statVal} style={{color:'#a78bfa'}}>{completed.length}</div><div className={s.statLabel}>Certificates</div></div></div>
      </div>

      <h2 className={styles.sectionTitle}>In Progress</h2>
      <div className={styles.courseGrid}>
        {inProgress.map(c=>(
          <div key={c.id} className={styles.courseCard} onClick={()=>navigate(`/courses/${c.id}`)}>
            <div className={styles.courseTop} style={{background:`linear-gradient(135deg,${c.color}22,${c.color}08)`,borderBottom:`1px solid ${c.color}22`}}>
              <span className={styles.statusBadge} style={{color:c.color,background:`${c.color}18`}}>{c.status}</span>
            </div>
            <div className={styles.courseBody}>
              <h3>{c.title}</h3>
              <p>{c.instructor}</p>
              <div className={styles.progressInfo}>
                <div className={s.progressBar}><div className={s.progressFill} style={{width:`${c.progress}%`,background:`linear-gradient(90deg,${c.color},${c.color}99)`}}/></div>
                <span style={{color:c.color}}>{c.progress}%</span>
              </div>
              <p className={styles.lessonInfo}>{c.done} / {c.total} lessons</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className={styles.sectionTitle}>Completed</h2>
      <div className={styles.courseGrid}>
        {completed.map(c=>(
          <div key={c.id} className={styles.courseCard}>
            <div className={styles.courseTop} style={{background:'rgba(52,211,153,0.08)',borderBottom:'1px solid rgba(52,211,153,0.15)'}}>
              <span className={styles.statusBadge} style={{color:'var(--accent-3)',background:'rgba(52,211,153,0.12)'}}>Completed ✓</span>
              <button className={styles.certBtn}>View Certificate</button>
            </div>
            <div className={styles.courseBody}>
              <h3>{c.title}</h3>
              <p>{c.instructor}</p>
              <div className={s.progressBar}><div className={s.progressFill} style={{width:'100%',background:'linear-gradient(90deg,var(--accent-3),#22d3ee)'}}/></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
