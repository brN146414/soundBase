import { useNavigate } from 'react-router-dom'
import { iems } from '../../data/iems'
import IEMGrid from '../../components/IEMGrid/IEMGrid'
import SoundRadar from '../../components/SoundRadar/SoundRadar'
import styles from './Home.module.css'

const featured = iems.filter((iem) => iem.featured)
const spotlight = iems.find((iem) => iem.id === 1)

const Home = () => {
  const navigate = useNavigate()

  const goToCatalog = () => navigate('/catalogo')
  const goToComparator = () => navigate('/comparador')

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <span className={styles.kicker}>Guia de IEMs · Áudio Portátil</span>
          <h1 className={styles.title}>
            Descubra o som que <span className={styles.titleAccent}>combina com você</span>
          </h1>
          <p className={styles.subtitle}>
            SoundBase reúne fones intra-auriculares (IEMs), compara assinaturas sonoras lado a
            lado e te ajuda a escolher entre grave, médio ou agudo — sem depender da opinião de
            terceiros.
          </p>
          <div className={styles.heroActions}>
            <button className={styles.btnPrimary} onClick={goToCatalog}>
              Explorar catálogo
            </button>
            <button className={styles.btnGhost} onClick={goToComparator}>
              Comparar fones
            </button>
          </div>
        </div>

        <div className={styles.heroArt} aria-hidden="true">
          <svg viewBox="0 0 320 320" className={styles.heroSvg}>
            <defs>
              <linearGradient id="hpGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#4f46e5" />
              </linearGradient>
            </defs>
            <circle cx="160" cy="160" r="140" fill="url(#hpGrad)" opacity="0.08" />
            <circle cx="160" cy="160" r="100" fill="none" stroke="#7c3aed" strokeOpacity="0.25" strokeWidth="1.5" />
            <path
              d="M70 150 a90 90 0 0 1 180 0"
              fill="none"
              stroke="url(#hpGrad)"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <rect x="56" y="142" width="28" height="60" rx="14" fill="url(#hpGrad)" />
            <rect x="236" y="142" width="28" height="60" rx="14" fill="url(#hpGrad)" />
            <g opacity="0.85">
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <rect
                  key={i}
                  x={120 + i * 12}
                  y={160 - [18, 30, 12, 38, 16, 26, 10][i]}
                  width="6"
                  height={[36, 60, 24, 76, 32, 52, 20][i]}
                  rx="3"
                  fill="#a78bfa"
                  className={styles.heroWaveBar}
                  style={{ animationDelay: `${i * 0.12}s` }}
                />
              ))}
            </g>
          </svg>
        </div>
      </section>

      <section className={styles.features}>
        <div className={styles.featureCard}>
          <span className={styles.featureIcon}>🎯</span>
          <h3>Assinatura Sonora</h3>
          <p>Veja graves, médios, agudos, palco e imaging em um radar visual interativo.</p>
        </div>
        <div className={styles.featureCard}>
          <span className={styles.featureIcon}>⚖️</span>
          <h3>Comparação Direta</h3>
          <p>Coloque dois IEMs lado a lado e enxergue as diferenças tonais na hora.</p>
        </div>
        <div className={styles.featureCard}>
          <span className={styles.featureIcon}>📚</span>
          <h3>Glossário Técnico</h3>
          <p>Entenda termos como Harman Target, planar magnético e sibilância.</p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Em destaque</h2>
          <button className={styles.linkBtn} onClick={goToCatalog}>
            Ver catálogo completo →
          </button>
        </div>
        <IEMGrid items={featured} />
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Explore a assinatura sonora</h2>
        </div>
        <div className={styles.spotlightGrid}>
          <div className={styles.spotlightInfo}>
            <span className={styles.spotlightBrand}>{spotlight.brand}</span>
            <h3 className={styles.spotlightName}>{spotlight.name}</h3>
            <p>{spotlight.description}</p>
            <p className={styles.spotlightHint}>
              Passe o mouse sobre os eixos do radar ao lado e clique em
              <b> "Ver em barras"</b> para mudar a visualização.
            </p>
          </div>
          <SoundRadar
            items={[{ label: `${spotlight.brand} ${spotlight.name}`, color: spotlight.color, signature: spotlight.signature }]}
          />
        </div>
      </section>
    </div>
  )
}

export default Home
