import styles from './SearchFilter.module.css'

const SearchFilter = ({
  searchText,
  onSearchTextChange,
  selectedType,
  onTypeChange,
  sortBy,
  onSortChange,
  types,
  resultCount,
}) => {
  return (
    <div className={styles.container}>
      <div className={styles.searchWrapper}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          type="text"
          value={searchText}
          onChange={(e) => onSearchTextChange(e.target.value)}
          placeholder="Buscar por nome ou marca..."
          className={styles.searchInput}
        />
        {searchText && (
          <button className={styles.clearBtn} onClick={() => onSearchTextChange('')}>
            ✕
          </button>
        )}
      </div>

      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Tipo</label>
          <select
            value={selectedType}
            onChange={(e) => onTypeChange(e.target.value)}
            className={styles.select}
          >
            {types.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Ordenar</label>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className={styles.select}
          >
            <option value="rating">Melhor avaliado</option>
            <option value="price-asc">Menor preço</option>
            <option value="price-desc">Maior preço</option>
            <option value="name">A → Z</option>
          </select>
        </div>

        <div className={styles.resultBadge}>
          <span className={styles.resultCount}>{resultCount}</span>
          <span className={styles.resultLabel}>resultado{resultCount !== 1 ? 's' : ''}</span>
        </div>
      </div>
    </div>
  )
}

export default SearchFilter
