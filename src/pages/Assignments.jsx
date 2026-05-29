import React, { useState } from 'react'
import { ClipboardList, Clock, CheckCircle, AlertCircle, Upload } from 'lucide-react'
import s from '../components/shared.module.css'
import styles from './Assignments.module.css'

const TABS = ['All','Pending','Submitted','Graded']
const ASSIGNMENTS = [
  { id:1, title:'Build a REST API with Node.js', course:'Full-Stack Web Development', due:'May 15, 2026', status:'Pending', points:100, priority:'high' },
  { id:2, title:'SQL Query Optimization Lab', course:'SQL & Database Design', due:'May 18, 2026', status:'Submitted', points:80, grade:null },
  { id:3, title:'Figma Prototype — E-commerce App', course:'UI/UX Design Mastery', due:'May 10, 2026', status:'Graded', points:100, grade:94 },
  { id:4, title:'Pandas EDA Notebook', course:'Data Science Fundamentals', due:'May 20, 2026', status:'Pending', points:60, priority:'medium' },
  { id:5, title:'User Research Report', course:'Product Management 101', due:'Apr 28, 2026', status:'Graded', points:80, grade:88 },
  { id:6, title:'Network Security Audit', course:'Cybersecurity Essentials', due:'May 25, 2026', status:'Pending', points:120, priority:'low' },
]

const statusColor = { Pending:'#fbbf24', Submitted:'#4f8ef7', Graded:'#34d399' }
const statusBg = { Pending:'rgba(251,191,36,0.1)', Submitted:'rgba(79,142,247,0.1)', Graded:'rgba(52,211,153,0.1)' }
const statusIcon = { Pending: <AlertCircle size={14}/>, Submitted: <Clock size={14}/>, Graded: <CheckCircle size={14}/> }

export default function Assignments() {
  const [tab, setTab] = useState('All')
  const filtered = ASSIGNMENTS.filter(a=>tab==='All'||a.status===tab)

  return (
    <div>
      <div className={`${s.pageHeader} fade-up`}><h1>Assignments</h1><p>Submit and track all your course assignments</p></div>
      <div className={styles.tabRow}>
        {TABS.map(t=>(
          <button key={t} className={`${styles.tab} ${tab===t?styles.active:''}`} onClick={()=>setTab(t)}>
            {t} <span className={styles.tabCount}>{t==='All'?ASSIGNMENTS.length:ASSIGNMENTS.filter(a=>a.status===t).length}</span>
          </button>
        ))}
      </div>
      <div className={styles.list}>
        {filtered.map(a=>(
          <div key={a.id} className={styles.row}>
            <div className={styles.rowLeft}>
              <ClipboardList size={18} color={statusColor[a.status]} />
            </div>
            <div className={styles.rowBody}>
              <div className={styles.rowTitle}>{a.title}</div>
              <div className={styles.rowMeta}>
                <span>{a.course}</span>
                <span>·</span>
                <span><Clock size={12}/> Due {a.due}</span>
                <span>·</span>
                <span>{a.points} pts</span>
              </div>
            </div>
            <div className={styles.rowRight}>
              <span className={styles.statusBadge} style={{color:statusColor[a.status],background:statusBg[a.status]}}>
                {statusIcon[a.status]} {a.status}
              </span>
              {a.status==='Graded' && <span className={styles.grade}>{a.grade}/{a.points}</span>}
              {a.status==='Pending' && (
                <button className={styles.submitBtn}><Upload size={13}/> Submit</button>
              )}
            </div>
          </div>
        ))}
        {filtered.length===0 && <div className={s.emptyState}><h3>No assignments here</h3><p>Check another tab</p></div>}
      </div>
    </div>
  )
}
