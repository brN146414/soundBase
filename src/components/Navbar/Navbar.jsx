import { NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'

const Navbar = () => {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <NavLink to="/" className={styles.brand}>
          <span className={styles.brandIcon}>🎧</span>
          <span className={styles.brandName}>Sound<span className={styles.brandAccent}>Base</span></span>
        </NavLink>

        <ul className={styles.links}>
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.linkActive}` : styles.link
              }
            >
              Início
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/catalogo"
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.linkActive}` : styles.link
              }
            >
              Catálogo
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/comparador"
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.linkActive}` : styles.link
              }
            >
              Comparador
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/glossario"
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.linkActive}` : styles.link
              }
            >
              Glossário
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
