import React, { useState } from 'react'
import { User, Mail, Phone, MapPin, Edit2, Save, Award, BookOpen, Clock, Star } from 'lucide-react'
import s from '../components/shared.module.css'
import styles from './Profile.module.css'

export default function Profile() {
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name:'Alex Johnson', email:'alex@example.com', phone:'+91 98765 43210', location:'Bangalore, India', bio:'Full-stack developer in training. Passionate about building products that matter.' })

  const update = (k,v) => setForm(f=>({...f,[k]:v}))

  return (
    <div>
      <div className={`${s.pageHeader} fade-up`}><h1>My Profile</h1><p>Manage your account and preferences</p></div>
      <div className={styles.layout}>
        {/* Left panel */}
        <div className={styles.leftPanel}>
          <div className={`${s.card} ${styles.avatarCard} fade-up`}>
            <div className={styles.avatarWrap}>
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=lms42" className={styles.avatar} alt=""/>
              <button className={styles.editAvatarBtn}><Edit2 size={12}/></button>
            </div>
            <h2 className={styles.profileName}>{form.name}</h2>
            <p className={styles.profileRole}>Student · Pro Plan</p>
            <div className={styles.profileStats}>
              <div><span>8</span><span>Courses</span></div>
              <div><span>47h</span><span>Learned</span></div>
              <div><span>3</span><span>Certs</span></div>
            </div>
          </div>

          <div className={`${s.card} fade-up fade-up-1`}>
            <div className={s.cardHeader}><span className={s.cardTitle}>Achievements</span></div>
            {[{label:'First Course Completed',icon:'🎓',date:'Jan 2026'},{label:'7-Day Streak',icon:'🔥',date:'Mar 2026'},{label:'Top 10% Learner',icon:'⭐',date:'Apr 2026'}].map(a=>(
              <div key={a.label} className={styles.achieveRow}>
                <span className={styles.achieveIcon}>{a.icon}</span>
                <div><div className={styles.achieveLabel}>{a.label}</div><div className={styles.achieveDate}>{a.date}</div></div>
              </div>
            ))}
          </div>
        </div>

        {/* Right panel */}
        <div className={styles.rightPanel}>
          <div className={`${s.card} fade-up fade-up-1`}>
            <div className={s.cardHeader}>
              <span className={s.cardTitle}>Personal Information</span>
              <button className={styles.editBtn} onClick={()=>setEditing(!editing)}>
                {editing ? <><Save size={14}/> Save</> : <><Edit2 size={14}/> Edit</>}
              </button>
            </div>
            <div className={styles.formGrid}>
              {[
                { icon: User, label:'Full Name', key:'name', type:'text' },
                { icon: Mail, label:'Email', key:'email', type:'email' },
                { icon: Phone, label:'Phone', key:'phone', type:'tel' },
                { icon: MapPin, label:'Location', key:'location', type:'text' },
              ].map(({ icon:Icon, label, key, type }) => (
                <div key={key} className={styles.field}>
                  <label>{label}</label>
                  <div className={styles.inputWrap}>
                    <Icon size={15}/>
                    <input type={type} value={form[key]} disabled={!editing} onChange={e=>update(key,e.target.value)} className={editing?styles.active:''} />
                  </div>
                </div>
              ))}
              <div className={`${styles.field} ${styles.full}`}>
                <label>Bio</label>
                <textarea className={`${styles.textarea} ${editing?styles.active:''}`} value={form.bio} disabled={!editing} onChange={e=>update('bio',e.target.value)} rows={3}/>
              </div>
            </div>
          </div>

          <div className={`${s.card} fade-up fade-up-2`}>
            <div className={s.cardHeader}><span className={s.cardTitle}>Learning Preferences</span></div>
            <div className={styles.prefGrid}>
              {[{label:'Daily Goal',val:'1 hour/day'},{label:'Preferred Time',val:'Evening (6–9 PM)'},{label:'Notification Frequency',val:'Daily digest'},{label:'Language',val:'English'}].map(p=>(
                <div key={p.label} className={styles.prefItem}><span className={styles.prefLabel}>{p.label}</span><span className={styles.prefVal}>{p.val}</span></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
