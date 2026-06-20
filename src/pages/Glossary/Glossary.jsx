import { useState } from 'react'
import { glossary } from '../../data/glossary'
import styles from './Glossary.module.css'

const Glossary = () => {
  const [searchText, setSearchText] = useState('')
  const [expandedId, setExpandedId] = useState(null)

  const filteredTerms = glossary.filter((item) =>
    item.term.toLowerCase().includes(searchText.toLowerCase())
  )

  const toggleTerm = (id) => {
    setExpandedId((current) => (current === id ? null : id))
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Glossário de Áudio</h1>
        <p>Termos técnicos do universo de IEMs explicados de forma direta.</p>
      </header>

      <input
        type="text"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        placeholder="Buscar termo..."
        className={styles.search}
      />

      {filteredTerms.length === 0 ? (
        <div className={styles.empty}>
          <p>Nenhum termo encontrado para "{searchText}".</p>
        </div>
      ) : (
        <div className={styles.list}>
          {filteredTerms.map((item) => {
            const isOpen = expandedId === item.id
            return (
              <div
                key={item.id}
                className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}
              >
                <button className={styles.itemHeader} onClick={() => toggleTerm(item.id)}>
                  <div className={styles.itemHeaderText}>
                    <span className={styles.category}>{item.category}</span>
                    <h3 className={styles.term}>{item.term}</h3>
                  </div>
                  <span className={styles.chevron}>{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <p className={styles.definition}>{item.definition}</p>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Glossary
