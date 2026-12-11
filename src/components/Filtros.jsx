const categorias = ['Todas', 'Doce', 'Salgado', 'Bebida']

export default function Filtros({ busca, setBusca, categoria, setCategoria }) {
  return (
    <div className="filtros">
      <input
        type="search"
        aria-label="Buscar receita"
        placeholder="Buscar receita pelo nome"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />
      {categorias.map((c) => (
        <button key={c} className={c === categoria ? 'ativo' : ''} onClick={() => setCategoria(c)}>
          {c}
        </button>
      ))}
    </div>
  )
}
