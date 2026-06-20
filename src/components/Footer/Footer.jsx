import styles from './Footer.module.css'

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span>🎧</span>
          <span className={styles.brandText}>SoundBase</span>
        </div>
        <p className={styles.tagline}>
          Explore, compare e descubra seu próximo IEM favorito.
        </p>
        <p className={styles.copy}>
          Projeto acadêmico — UNIUBE · Linguagem de Programação para Internet · 2026
        </p>
      </div>
    </footer>
  )
}

export default Footer
