import { useState, useMemo } from 'react'
import { iems } from '../../data/iems'
import SearchFilter from '../../components/SearchFilter/SearchFilter'
import IEMGrid from '../../components/IEMGrid/IEMGrid'
import styles from './Catalog.module.css'

const TYPES = ['Todos', ...new Set(iems.map((iem) => iem.type))]

// Estado de busca/filtro/ordenação vive aqui (componente pai) e é repassado
// via props para os componentes filhos SearchFilter e IEMGrid — Lift State Up.
const Catalog = () => {
  const [searchText, setSearchText] = useState('')
  const [selectedType, setSelectedType] = useState('Todos')
  const [sortBy, setSortBy] = useState('rating')

  const filteredItems = useMemo(() => {
    let result = iems.filter((iem) => {
      const matchesText =
        iem.name.toLowerCase().includes(searchText.toLowerCase()) ||
        iem.brand.toLowerCase().includes(searchText.toLowerCase())
      const matchesType = selectedType === 'Todos' || iem.type === selectedType
      return matchesText && matchesType
    })

    switch (sortBy) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price)
        break
      case 'name':
        result = [...result].sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        result = [...result].sort((a, b) => b.rating - a.rating)
    }

    return result
  }, [searchText, selectedType, sortBy])

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Catálogo de IEMs</h1>
        <p>Filtre por tipo de driver, busque por nome ou marca e ordene como preferir.</p>
      </header>

      <SearchFilter
        searchText={searchText}
        onSearchTextChange={setSearchText}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        sortBy={sortBy}
        onSortChange={setSortBy}
        types={TYPES}
        resultCount={filteredItems.length}
      />

      <IEMGrid
        items={filteredItems}
        emptyMessage="Nenhum fone encontrado com esses filtros. Tente ajustar a busca."
      />
    </div>
  )
}

export default Catalog
