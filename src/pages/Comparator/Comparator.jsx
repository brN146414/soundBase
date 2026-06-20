import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { iems } from '../../data/iems'
import SoundRadar from '../../components/SoundRadar/SoundRadar'
import styles from './Comparator.module.css'

const COLOR_A = '#7c3aed'
const COLOR_B = '#10b981'

const Comparator = () => {
  const [searchParams] = useSearchParams()
  const [idA, setIdA] = useState('')
  const [idB, setIdB] = useState('')

  // Lê o parâmetro de busca "?iem=ID" enviado pelo IEMCard via useNavigate
  useEffect(() => {
    const queryId = searchParams.get('iem')
    if (queryId) {
      setIdA(queryId)
    }
  }, [searchParams])

  const itemA = iems.find((iem) => String(iem.id) === idA)
  const itemB = iems.find((iem) => String(iem.id) === idB)

  const radarItems = []
  if (itemA) {
    radarItems.push({
      label: `${itemA.brand} ${itemA.name}`,
      color: COLOR_A,
      signature: itemA.signature,
    })
  }
  if (itemB) {
    radarItems.push({
      label: `${itemB.brand} ${itemB.name}`,
      color: COLOR_B,
      signature: itemB.signature,
    })
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Comparador de IEMs</h1>
        <p>Selecione até dois fones e veja a assinatura sonora sobreposta no radar.</p>
      </header>

      <div className={styles.selectors}>
        <div className={styles.selectorCard} style={{ '--marker-color': COLOR_A }}>
          <label className={styles.selectorLabel}>
            <span className={styles.marker} />
            Fone A
          </label>
          <select
            value={idA}
            onChange={(e) => setIdA(e.target.value)}
            className={styles.select}
          >
            <option value="">Selecione um fone...</option>
            {iems.map((iem) => (
              <option key={iem.id} value={iem.id}>
                {iem.brand} {iem.name}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.vsLabel}>VS</div>

        <div className={styles.selectorCard} style={{ '--marker-color': COLOR_B }}>
          <label className={styles.selectorLabel}>
            <span className={styles.marker} />
            Fone B
          </label>
          <select
            value={idB}
            onChange={(e) => setIdB(e.target.value)}
            className={styles.select}
          >
            <option value="">Selecione um fone...</option>
            {iems.map((iem) => (
              <option key={iem.id} value={iem.id}>
                {iem.brand} {iem.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {radarItems.length === 0 ? (
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon}>🎚️</span>
          <p>Selecione pelo menos um fone acima para visualizar a assinatura sonora.</p>
        </div>
      ) : (
        <div className={styles.resultGrid}>
          <SoundRadar items={radarItems} />

          <div className={styles.detailsCol}>
            {[itemA, itemB].filter(Boolean).map((item, i) => (
              <div
                key={item.id}
                className={styles.detailCard}
                style={{ '--marker-color': i === 0 ? COLOR_A : COLOR_B }}
              >
                <div className={styles.detailHeader}>
                  <span className={styles.marker} />
                  <h3>{item.brand} {item.name}</h3>
                </div>
                <dl className={styles.detailList}>
                  <div className={styles.detailRow}>
                    <dt>Tipo</dt>
                    <dd>{item.type}</dd>
                  </div>
                  <div className={styles.detailRow}>
                    <dt>Preço</dt>
                    <dd>R$ {item.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</dd>
                  </div>
                  <div className={styles.detailRow}>
                    <dt>Avaliação</dt>
                    <dd>★ {item.rating}</dd>
                  </div>
                </dl>
              </div>
            ))}

            {itemA && itemB && (
              <div className={styles.diffCard}>
                <h4>Diferença de preço</h4>
                <p>
                  R${' '}
                  {Math.abs(itemA.price - itemB.price).toLocaleString('pt-BR', {
                    minimumFractionDigits: 2,
                  })}{' '}
                  {itemA.price > itemB.price
                    ? `(${itemA.name} é mais caro)`
                    : `(${itemB.name} é mais caro)`}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Comparator
