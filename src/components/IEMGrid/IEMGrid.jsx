import IEMCard from '../IEMCard/IEMCard'
import styles from './IEMGrid.module.css'

const IEMGrid = ({ items, emptyMessage }) => {
  if (items.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>🔇</span>
        <p className={styles.emptyText}>
          {emptyMessage || 'Nenhum item encontrado.'}
        </p>
      </div>
    )
  }

  return (
    <div className={styles.grid}>
      {items.map((iem) => (
        <IEMCard key={iem.id} {...iem} />
      ))}
    </div>
  )
}

export default IEMGrid
