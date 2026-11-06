import { NavLink } from 'react-router-dom'
import { BellIcon, GridIcon, HeartIcon, StarIcon, TvIcon } from './icons/Icons'
import styles from './NavTabs.module.css'

const abas = [
  { to: '/', label: 'Catálogo', fim: true, Icon: GridIcon },
  { to: '/favoritos', label: 'Favoritos', Icon: HeartIcon },
  { to: '/desejos', label: 'Desejos', Icon: StarIcon },
  { to: '/streamings', label: 'Streamings', Icon: TvIcon },
  { to: '/notificacoes', label: 'Notificações', Icon: BellIcon },
]

export default function NavTabs({ aberto, onNavigate }) {
  return (
    <nav className={`${styles.nav} ${aberto ? styles.navAberto : ''}`}>
      <div className={`container ${styles.navInner}`}>
        {abas.map((aba) => (
          <NavLink
            key={aba.to}
            to={aba.to}
            end={aba.fim}
            onClick={onNavigate}
            className={({ isActive }) => `${styles.tab} ${isActive ? styles.tabActive : ''}`}
          >
            <aba.Icon className={styles.tabIcon} />
            {aba.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
