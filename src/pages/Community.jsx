import React, { useState } from 'react'
import { MessageSquare, ThumbsUp, Users, Pin, Search } from 'lucide-react'
import s from '../components/shared.module.css'
import styles from './Community.module.css'

const POSTS = [
  { id:1, author:'Priya K.', seed:'pk', time:'2h ago', course:'React Advanced', title:'How do I handle complex state with useReducer + Context?', body:'I have a large app with many nested components and prop drilling is getting messy. Anyone have tips on structuring context providers?', likes:24, replies:8, pinned:true },
  { id:2, author:'James Lee', seed:'jl', time:'4h ago', course:'Data Science', title:'Best way to handle missing values in pandas?', body:'Working on a project with lots of NaN values. Should I drop rows, fill with mean, or try something more advanced like KNN imputation?', likes:18, replies:5, pinned:false },
  { id:3, author:'Sara M.', seed:'sm', time:'1d ago', course:'UI/UX Design', title:'Figma auto-layout vs manual positioning — when to use which?', body:'Still getting my head around Figma. Auto-layout seems powerful but I keep running into edge cases. Would love to see how others approach this.', likes:31, replies:12, pinned:false },
  { id:4, author:'Carlos R.', seed:'cr', time:'1d ago', course:'Full-Stack', title:'JWT vs Session cookies for auth — 2026 best practices?', body:'Building auth for a SPA + REST API. Lots of conflicting advice online. What does everyone here use and why?', likes:42, replies:19, pinned:false },
]

export default function Community() {
  const [liked, setLiked] = useState({})
  const toggle = id => setLiked(l=>({...l,[id]:!l[id]}))

  return (
    <div>
      <div className={`${s.pageHeader} fade-up`}><h1>Community Forum</h1><p>Ask questions, share knowledge, help each other learn</p></div>
      <div className={`${styles.topBar} fade-up fade-up-1`}>
        <div className={styles.searchBox}><Search size={15}/><input placeholder="Search discussions…"/></div>
        <button className={styles.newBtn}><MessageSquare size={15}/> New Post</button>
      </div>
      <div className={`${styles.postList} fade-up fade-up-2`}>
        {POSTS.map(p=>(
          <div key={p.id} className={styles.post}>
            {p.pinned && <div className={styles.pin}><Pin size={12}/> Pinned</div>}
            <div className={styles.postHeader}>
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${p.seed}`} className={styles.avatar} alt=""/>
              <div>
                <span className={styles.author}>{p.author}</span>
                <span className={styles.meta}>{p.time} · {p.course}</span>
              </div>
            </div>
            <h3 className={styles.postTitle}>{p.title}</h3>
            <p className={styles.postBody}>{p.body}</p>
            <div className={styles.postFooter}>
              <button className={`${styles.likeBtn} ${liked[p.id]?styles.liked:''}`} onClick={()=>toggle(p.id)}>
                <ThumbsUp size={14}/> {p.likes+(liked[p.id]?1:0)}
              </button>
              <button className={styles.replyBtn}><MessageSquare size={14}/> {p.replies} Replies</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
