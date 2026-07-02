import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Hotel, CalendarCheck, Heart, LayoutDashboard, LogOut, Menu, X, Sun, Moon, Sparkles, UserRound } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'
import { useThemeStore } from '../stores/themeStore'
import LanguageSwitcher from './LanguageSwitcher'

function ThemeToggle() {
  const { t } = useTranslation()
  const { theme, toggle } = useThemeStore()
  return (
    <button
      onClick={toggle}
      className="btn-secondary px-3! py-2!"
      aria-label={t('nav.toggleTheme')}
      title={theme === 'dark' ? t('nav.switchToLight') : t('nav.switchToDark')}
    >
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}

export default function Navbar() {
  const { t } = useTranslation()
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    setMenuOpen(false)
    navigate('/')
  }

  const isActive = (path: string) => location.pathname === path

  const navLinkClass = (path: string) =>
    `nav-link flex items-center gap-1.5 font-medium transition-colors ${
      isActive(path) ? 'is-active text-accent' : 'text-muted hover:text-app'
    }`

  const links = (
    <>
      <Link to="/" className={navLinkClass('/')} onClick={() => setMenuOpen(false)}>
        {t('nav.home')}
      </Link>
      <Link to="/search" className={navLinkClass('/search')} onClick={() => setMenuOpen(false)}>
        {t('nav.hotels')}
      </Link>
      <Link to="/tours" className={navLinkClass('/tours')} onClick={() => setMenuOpen(false)}>
        {t('nav.tours')}
      </Link>
      <Link to="/assistant" className={navLinkClass('/assistant')} onClick={() => setMenuOpen(false)}>
        <Sparkles size={16} /> {t('nav.assistant')}
      </Link>
      {user && (
        <Link to="/my-bookings" className={navLinkClass('/my-bookings')} onClick={() => setMenuOpen(false)}>
          <CalendarCheck size={16} /> {t('nav.myBookings')}
        </Link>
      )}
      {user && (
        <Link to="/favorites" className={navLinkClass('/favorites')} onClick={() => setMenuOpen(false)}>
          <Heart size={16} /> {t('nav.favorites')}
        </Link>
      )}
      {user?.role === 'admin' && (
        <Link to="/admin" className={navLinkClass('/admin')} onClick={() => setMenuOpen(false)}>
          <LayoutDashboard size={16} /> {t('nav.admin')}
        </Link>
      )}
    </>
  )

  return (
    <nav className="glass-nav sticky top-0 z-50">
      <div className="nav-shell container-app flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark grid place-items-center w-10 h-10 rounded-xl text-white">
            <Hotel size={18} />
          </span>
          <span className="font-display text-xl font-bold text-app">Tajikistan<span className="gradient-text">Hotels</span></span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden xl:flex items-center gap-2">
          <div className="flex items-center gap-1 nav-links-panel">
            {links}
          </div>
          <div className="nav-actions flex items-center gap-2 ml-2 pl-3 border-l border-app">
          <LanguageSwitcher />
          <ThemeToggle />
          {user ? (
            <div className="flex items-center gap-2">
              <Link to="/profile" className="nav-profile flex items-center gap-2 px-3 py-2 rounded-xl text-muted hover:text-app transition">
                <span className="grid place-items-center w-7 h-7 rounded-lg surface-2"><UserRound size={14} /></span>
                <span className="max-w-28 truncate text-sm font-medium">{user.name}</span>
              </Link>
              <button onClick={handleLogout} className="btn-secondary nav-logout px-3! py-2!" title={t('common.logout')}>
                <LogOut size={16} /><span className="hidden 2xl:inline">{t('common.logout')}</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className={navLinkClass('/login')}>
                {t('common.login')}
              </Link>
              <Link to="/register" className="btn-primary px-5! py-2!">
                {t('common.register')}
              </Link>
            </div>
          )}
          </div>
        </div>

        {/* Mobile controls */}
        <div className="xl:hidden flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            className="text-app p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={t('nav.toggleMenu')}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="xl:hidden border-t border-app px-6 py-5 flex flex-col gap-2">
          {links}
          {user && (
            <Link to="/profile" className={navLinkClass('/profile')} onClick={() => setMenuOpen(false)}>
              {t('nav.profile')}
            </Link>
          )}
          {user ? (
            <button onClick={handleLogout} className="btn-secondary">
              <LogOut size={16} /> {t('common.logout')} ({user.name})
            </button>
          ) : (
            <div className="flex flex-col gap-3">
              <Link to="/login" className={navLinkClass('/login')} onClick={() => setMenuOpen(false)}>
                {t('common.login')}
              </Link>
              <Link to="/register" className="btn-primary" onClick={() => setMenuOpen(false)}>
                {t('common.register')}
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  )
}
