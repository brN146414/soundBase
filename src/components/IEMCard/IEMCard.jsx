import { useNavigate } from 'react-router-dom'
import styles from './IEMCard.module.css'

const StarRating = ({ rating }) => {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  return (
    <div className={styles.stars} title={`${rating}/5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={
            i < full
              ? styles.starFull
              : i === full && half
              ? styles.starHalf
              : styles.starEmpty
          }
        >
          ★
        </span>
      ))}
      <span className={styles.ratingNum}>{rating}</span>
    </div>
  )
}

const IEMCard = ({ id, name, brand, type, price, rating, description, tags, color, featured }) => {
  const navigate = useNavigate()

  const handleCompare = () => {
    navigate(`/comparador?iem=${id}`)
  }

  return (
    <article className={`${styles.card} ${featured ? styles.featured : ''}`}>
      {featured && <div className={styles.featuredBadge}>Destaque</div>}

      <div className={styles.avatar} style={{ background: `linear-gradient(135deg, ${color}30, ${color}10)`, borderColor: `${color}40` }}>
        <span className={styles.brandInitial} style={{ color }}>
          {brand.charAt(0)}
        </span>
        <div className={styles.waveform} style={{ '--wave-color': color }}>
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className={styles.waveBar} style={{ animationDelay: `${i * 0.1}s` }} />
          ))}
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.topRow}>
          <div>
            <h3 className={styles.name}>{brand} {name}</h3>
            <span className={styles.typeBadge}>{type}</span>
          </div>
          <StarRating rating={rating} />
        </div>

        <p className={styles.description}>{description}</p>

        <div className={styles.tags}>
          {tags.map((tag) => (
            <span key={tag} className={styles.tag} style={{ borderColor: `${color}50`, color: color }}>
              {tag}
            </span>
          ))}
        </div>

        <div className={styles.footer}>
          <span className={styles.price}>
            R${' '}
            {price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </span>
          <button
            className={styles.compareBtn}
            style={{ '--btn-color': color }}
            onClick={handleCompare}
          >
            Comparar →
          </button>
        </div>
      </div>
    </article>
  )
}

export default IEMCard
