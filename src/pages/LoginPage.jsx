import React, { useState } from 'react'
import { Zap, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import styles from './LoginPage.module.css'

export default function LoginPage({ onLogin }) {
  const [show, setShow] = useState(false)
  const [tab, setTab] = useState('login')

  return (
    <div className={styles.page}>
      <div className={styles.bg}>
        <div className={styles.blob1} /><div className={styles.blob2} />
      </div>

      <div className={styles.card}>
        {/* Logo */}
        <Link to="/" className={styles.logo}>
          <div className={styles.logoMark}><Zap size={18} /></div>
          <span>EduFlow</span>
        </Link>

        <div className={styles.tabs}>
          <button className={`${styles.tab} ${tab==='login'?styles.active:''}`} onClick={()=>setTab('login')}>Log In</button>
          <button className={`${styles.tab} ${tab==='signup'?styles.active:''}`} onClick={()=>setTab('signup')}>Sign Up</button>
        </div>

        {tab === 'login' ? (
          <>
            <div className={styles.field}>
              <label>Email</label>
              <div className={styles.inputWrap}>
                <Mail size={16} />
                <input type="email" placeholder="you@company.com" />
              </div>
            </div>
            <div className={styles.field}>
              <label>Password</label>
              <div className={styles.inputWrap}>
                <Lock size={16} />
                <input type={show ? 'text' : 'password'} placeholder="••••••••" />
                <button className={styles.eyeBtn} onClick={()=>setShow(!show)}>{show?<EyeOff size={15}/>:<Eye size={15}/>}</button>
              </div>
            </div>
            <div className={styles.forgotRow}>
              <a href="#">Forgot password?</a>
            </div>
            <button className={styles.submit} onClick={onLogin}>
              Continue <ArrowRight size={16} />
            </button>
            <div className={styles.divider}><span>or</span></div>
            <button className={styles.social}>
              <svg width="18" height="18" viewBox="0 0 18 18"><path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/><path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/><path d="M3.964 10.712A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.712V4.956H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.044l3.007-2.332z" fill="#FBBC05"/><path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.956L3.964 7.288C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/></svg>
              Continue with Google
            </button>
          </>
        ) : (
          <>
            <div className={styles.field}>
              <label>Full Name</label>
              <div className={styles.inputWrap}>
                <input type="text" placeholder="Jane Doe" style={{ paddingLeft: '16px' }} />
              </div>
            </div>
            <div className={styles.field}>
              <label>Email</label>
              <div className={styles.inputWrap}>
                <Mail size={16} />
                <input type="email" placeholder="you@company.com" />
              </div>
            </div>
            <div className={styles.field}>
              <label>Password</label>
              <div className={styles.inputWrap}>
                <Lock size={16} />
                <input type="password" placeholder="Min 8 characters" />
              </div>
            </div>
            <button className={styles.submit} onClick={onLogin}>
              Create Account <ArrowRight size={16} />
            </button>
          </>
        )}
        <p className={styles.terms}>By continuing, you agree to our <a href="#">Terms</a> & <a href="#">Privacy Policy</a>.</p>
      </div>
    </div>
  )
}
