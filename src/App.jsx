import { useState, useEffect } from 'react'
import Header from './components/Header.jsx'
import Filtros from './components/Filtros.jsx'
import ListaReceitas from './components/ListaReceitas.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  // Estados: guardam os dados e atualizam a tela quando mudam
  const [receitas, setReceitas] = useState([])
  const [busca, setBusca] = useState('')
  const [categoria, setCategoria] = useState('Todas')
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  // Roda uma vez, quando a página abre
  useEffect(() => {
    fetch('/receitas.json')
      .then((resposta) => {
        if (!resposta.ok) throw new Error('Falha na requisição')
        return resposta.json()
      })
      .then((dados) => setReceitas(dados))
      .catch(() => setErro('Não foi possível carregar as receitas. Recarregue a página.'))
      .finally(() => setCarregando(false))
  }, [])

  // Busca por nome + filtro por categoria
  const filtradas = receitas.filter(
    (r) =>
      r.nome.toLowerCase().includes(busca.toLowerCase()) &&
      (categoria === 'Todas' || r.categoria === categoria)
  )

  return (
    <>
      <Header />
      <main>
        <Filtros busca={busca} setBusca={setBusca} categoria={categoria} setCategoria={setCategoria} />
        {carregando && <p>Carregando receitas...</p>}
        {erro && <p>{erro}</p>}
        {!carregando && !erro && <ListaReceitas receitas={filtradas} />}
      </main>
      <Footer />
    </>
  )
}
