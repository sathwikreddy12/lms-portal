import React from 'react'
import { BarChart3, TrendingUp, Award } from 'lucide-react'
import s from '../components/shared.module.css'
import styles from './Grades.module.css'

const GRADES = [
  { course:'Full-Stack Web Development', assignments:[85,90,78], quizzes:[92,88,95], avg:88, grade:'B+', color:'#4f8ef7' },
  { course:'UI/UX Design Mastery', assignments:[96,94], quizzes:[98,92], avg:95, grade:'A', color:'#34d399' },
  { course:'SQL & Database Design', assignments:[88], quizzes:[90,85,92], avg:89, grade:'B+', color:'#a78bfa' },
  { course:'Product Management 101', assignments:[84,88,92], quizzes:[80], avg:86, grade:'B', color:'#f87171' },
]

const gradeColor = { 'A':'#34d399','A-':'#34d399','B+':'#4f8ef7','B':'#4f8ef7','B-':'#fbbf24','C':'#fb923c' }

export default function Grades() {
  const overallAvg = Math.round(GRADES.reduce((a,g)=>a+g.avg,0)/GRADES.length)
  return (
    <div>
      <div className={`${s.pageHeader} fade-up`}><h1>Grades & Performance</h1><p>Your academic performance across all courses</p></div>
      <div className={`${s.statsRow} fade-up fade-up-1`} style={{gridTemplateColumns:'repeat(3,1fr)'}}>
        <div className={s.statCard}><div className={s.statIcon} style={{background:'rgba(79,142,247,0.12)'}}><BarChart3 size={20} color="#4f8ef7"/></div><div className={s.statInfo}><div className={s.statVal} style={{color:'#4f8ef7'}}>{overallAvg}%</div><div className={s.statLabel}>Overall Average</div></div></div>
        <div className={s.statCard}><div className={s.statIcon} style={{background:'rgba(52,211,153,0.12)'}}><Award size={20} color="#34d399"/></div><div className={s.statInfo}><div className={s.statVal} style={{color:'#34d399'}}>A-</div><div className={s.statLabel}>Overall Grade</div></div></div>
        <div className={s.statCard}><div className={s.statIcon} style={{background:'rgba(167,139,250,0.12)'}}><TrendingUp size={20} color="#a78bfa"/></div><div className={s.statInfo}><div className={s.statVal} style={{color:'#a78bfa'}}>+5%</div><div className={s.statLabel}>vs Last Month</div></div></div>
      </div>
      <div className={`${styles.gradeList} fade-up fade-up-2`}>
        {GRADES.map(g=>(
          <div key={g.course} className={styles.gradeCard}>
            <div className={styles.gradeHeader}>
              <span className={styles.courseName}>{g.course}</span>
              <div className={styles.gradeBadge} style={{color:gradeColor[g.grade]||'var(--accent)',background:`${gradeColor[g.grade]||'var(--accent)'}18`}}>
                {g.grade}
              </div>
            </div>
            <div className={styles.scoreRow}>
              <div>
                <div className={styles.scoreLabel}>Assignments</div>
                <div className={styles.scores}>{g.assignments.map((sc,i)=><span key={i} style={{color:g.color}}>{sc}%</span>)}</div>
              </div>
              <div>
                <div className={styles.scoreLabel}>Quizzes</div>
                <div className={styles.scores}>{g.quizzes.map((sc,i)=><span key={i} style={{color:g.color}}>{sc}%</span>)}</div>
              </div>
              <div>
                <div className={styles.scoreLabel}>Average</div>
                <div className={styles.avgScore} style={{color:g.color}}>{g.avg}%</div>
              </div>
            </div>
            <div className={s.progressBar} style={{marginTop:14}}>
              <div className={s.progressFill} style={{width:`${g.avg}%`,background:`linear-gradient(90deg,${g.color},${g.color}88)`}}/>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
