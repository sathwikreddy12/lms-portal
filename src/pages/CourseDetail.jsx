import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Play, Lock, CheckCircle, ChevronDown, ChevronUp, Star, Users, Clock, ArrowLeft, BookOpen } from 'lucide-react'
import s from '../components/shared.module.css'
import styles from './CourseDetail.module.css'

const COURSES = {
  1: { title:'Full-Stack Web Development', color:'#4f8ef7', instructor:'Mark Chen', rating:4.9, students:3200, duration:'24h', level:'Intermediate',
    sections:[
      { title:'Getting Started', lessons:[{title:'Course Overview',dur:'5:20',free:true,done:true},{title:'Setting Up Your Environment',dur:'12:40',free:true,done:true},{title:'HTML & CSS Refresher',dur:'18:00',free:false,done:false}]},
      { title:'JavaScript Deep Dive', lessons:[{title:'ES6+ Features',dur:'22:00',free:false,done:false},{title:'Async/Await',dur:'19:30',free:false,done:false},{title:'DOM Manipulation',dur:'14:00',free:false,done:false}]},
      { title:'React Fundamentals', lessons:[{title:'Components & Props',dur:'16:20',free:false,done:false},{title:'State & Hooks',dur:'24:00',free:false,done:false},{title:'Context API',dur:'18:10',free:false,done:false}]},
      { title:'Node.js & Express', lessons:[{title:'Building REST APIs',dur:'28:00',free:false,done:false},{title:'Authentication & JWT',dur:'22:30',free:false,done:false}]},
    ]
  },
}

export default function CourseDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const course = COURSES[id] || COURSES[1]
  const [openSection, setOpenSection] = useState(0)
  const [activeLesson, setActiveLesson] = useState(course.sections[0].lessons[0])
  const totalLessons = course.sections.reduce((a,s)=>a+s.lessons.length,0)
  const doneLessons = course.sections.reduce((a,s)=>a+s.lessons.filter(l=>l.done).length,0)

  return (
    <div>
      <button className={styles.back} onClick={()=>navigate('/courses')}>
        <ArrowLeft size={16} /> Back to Courses
      </button>

      <div className={styles.layout}>
        {/* Left: Video + info */}
        <div className={styles.left}>
          {/* Video Player */}
          <div className={styles.player} style={{ '--c': course.color }}>
            <div className={styles.playerBg} />
            <div className={styles.playerPlay}>
              <div className={styles.playCircle}><Play size={28} fill="white" color="white" /></div>
              <p>{activeLesson.title}</p>
            </div>
            <div className={styles.playerBar}>
              <div className={styles.playerProgress}><div className={styles.playerFill} style={{ width: '35%', background: course.color }} /></div>
              <span className={styles.playerTime}>8:24 / {activeLesson.dur}</span>
            </div>
          </div>

          {/* Course Info */}
          <div className={`${s.card} ${styles.infoCard}`}>
            <div className={styles.infoHeader}>
              <h1 className={styles.courseTitle}>{course.title}</h1>
              <span className={s.badgeBlue}>{course.level}</span>
            </div>
            <div className={styles.courseMeta}>
              <span><Star size={14} fill="#fbbf24" color="#fbbf24" /> {course.rating}</span>
              <span><Users size={14} /> {course.students.toLocaleString()} students</span>
              <span><Clock size={14} /> {course.duration}</span>
              <span><BookOpen size={14} /> {totalLessons} lessons</span>
            </div>
            <p className={styles.courseDesc}>
              This comprehensive course takes you from the basics to building production-ready full-stack applications. You'll work on real projects that you can add to your portfolio immediately.
            </p>
            <div className={styles.instructorRow}>
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${course.instructor}`} className={styles.instructorAvatar} alt="" />
              <div>
                <div className={styles.instructorName}>{course.instructor}</div>
                <div className={styles.instructorTitle}>Senior Engineer @ Google · 12 courses</div>
              </div>
            </div>
            <div className={styles.progressRow}>
              <span>Your progress: {Math.round(doneLessons/totalLessons*100)}%</span>
              <span>{doneLessons}/{totalLessons} lessons</span>
            </div>
            <div className={s.progressBar}>
              <div className={s.progressFill} style={{ width: `${doneLessons/totalLessons*100}%`, background: course.color }} />
            </div>
          </div>
        </div>

        {/* Right: Curriculum */}
        <div className={styles.curriculum}>
          <h2 className={styles.curriculumTitle}>Course Curriculum</h2>
          {course.sections.map((sec, si) => (
            <div key={si} className={styles.section}>
              <button className={styles.secHeader} onClick={()=>setOpenSection(si===openSection?-1:si)}>
                <div>
                  <span className={styles.secTitle}>{sec.title}</span>
                  <span className={styles.secCount}>{sec.lessons.length} lessons</span>
                </div>
                {openSection===si ? <ChevronUp size={16}/> : <ChevronDown size={16}/>}
              </button>
              {openSection===si && (
                <div className={styles.lessonList}>
                  {sec.lessons.map((lesson, li) => (
                    <div key={li}
                      className={`${styles.lessonRow} ${activeLesson.title===lesson.title?styles.active:''} ${lesson.done?styles.done:''}`}
                      onClick={()=>lesson.free && setActiveLesson(lesson)}
                    >
                      <div className={styles.lessonIcon}>
                        {lesson.done ? <CheckCircle size={15} color="var(--accent-3)" />
                          : lesson.free ? <Play size={13} color="var(--accent)" />
                          : <Lock size={13} color="var(--text-muted)" />}
                      </div>
                      <span className={styles.lessonTitle}>{lesson.title}</span>
                      <span className={styles.lessonDur}>{lesson.dur}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
