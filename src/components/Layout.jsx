import React, { useState } from 'react'
import { Outlet, NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, BookOpen, GraduationCap, ClipboardList,
  BarChart3, Users, User, LogOut, ChevronLeft, Bell,
  Search, Menu, X, Zap
} from 'lucide-react'
import styles from './Layout.module.css'

const NAV = [
  { to: '/dashboard',   icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/courses',     icon: BookOpen,         label: 'Courses' },
  { to: '/my-learning', icon: GraduationCap,    label: 'My Learning' },
  { to: '/assignments', icon: ClipboardList,     label: 'Assignments' },
  { to: '/grades',      icon: BarChart3,         label: 'Grades' },
  { to: '/community',   icon: Users,             label: 'Community' },
]

/* ── CLIENT LOGO SLOT ─────────────────────────────────────────────────────── */
/* Replace the <DefaultLogo /> below with <img src={clientLogo} alt="..." />   */
function DefaultLogo() {
  return (
    <div className={styles.defaultLogo}>
      <div className={styles.logoMark}>
        <Zap size={18} strokeWidth={2.5} />
      </div>
      <span className={styles.logoText}>EduFlow</span>
    </div>
  )
}

export default function Layout({ onLogout }) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  return (
    <div className={styles.shell}>
      {/* ── Mobile overlay ── */}
      {mobileOpen && (
        <div className={styles.overlay} onClick={() => setMobileOpen(false)} />
      )}

      {/* ── Sidebar ── */}
      <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''} ${mobileOpen ? styles.mobileOpen : ''}`}>
        {/* Logo */}
        <div className={styles.sidebarHeader}>
          <div className={styles.logoWrap}>
            {/* CLIENT LOGO GOES HERE — swap DefaultLogo with client's logo */}
            <DefaultLogo />
          </div>
          <button className={styles.collapseBtn} onClick={() => setCollapsed(!collapsed)}>
            <ChevronLeft size={16} />
          </button>
        </div>

        {/* Navigation */}
        <nav className={styles.nav}>
          <div className={styles.navSection}>
            <span className={styles.navLabel}>Main Menu</span>
            {NAV.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `${styles.navItem} ${isActive ? styles.active : ''}`
                }
                onClick={() => setMobileOpen(false)}
              >
                <span className={styles.navIcon}><Icon size={18} /></span>
                <span className={styles.navText}>{label}</span>
                {location.pathname === to && <span className={styles.activeBar} />}
              </NavLink>
            ))}
          </div>

          <div className={styles.navSection}>
            <span className={styles.navLabel}>Account</span>
            <NavLink to="/profile" className={({ isActive }) => `${styles.navItem} ${isActive ? styles.active : ''}`} onClick={() => setMobileOpen(false)}>
              <span className={styles.navIcon}><User size={18} /></span>
              <span className={styles.navText}>Profile</span>
            </NavLink>
            <button className={styles.navItem} onClick={onLogout}>
              <span className={styles.navIcon}><LogOut size={18} /></span>
              <span className={styles.navText}>Log Out</span>
            </button>
          </div>
        </nav>

        {/* Progress teaser */}
        {!collapsed && (
          <div className={styles.sidebarFooter}>
            <div className={styles.xpCard}>
              <div className={styles.xpTop}>
                <span>Weekly Goal</span>
                <span className={styles.xpVal}>72%</span>
              </div>
              <div className={styles.xpBar}>
                <div className={styles.xpFill} style={{ width: '72%' }} />
              </div>
              <p>4 of 6 lessons done</p>
            </div>
          </div>
        )}
      </aside>

      {/* ── Main area ── */}
      <div className={styles.main}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <button className={styles.menuBtn} onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className={styles.searchWrap}>
              <Search size={16} className={styles.searchIcon} />
              <input
                className={styles.searchInput}
                type="text"
                placeholder="Search courses, lessons…"
              />
            </div>
          </div>
          <div className={styles.headerRight}>
            <button className={styles.notifBtn}>
              <Bell size={18} />
              <span className={styles.notifDot} />
            </button>
            <NavLink to="/profile" className={styles.avatar}>
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=lms42" alt="avatar" />
            </NavLink>
          </div>
        </header>

        {/* Page content */}
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
