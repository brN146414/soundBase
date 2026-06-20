import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Home from './pages/Home/Home'
import Catalog from './pages/Catalog/Catalog'
import Comparator from './pages/Comparator/Comparator'
import Glossary from './pages/Glossary/Glossary'

const App = () => {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalog />} />
          <Route path="/comparador" element={<Comparator />} />
          <Route path="/glossario" element={<Glossary />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
