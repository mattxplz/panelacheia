import CardReceita from './CardReceita.jsx'

export default function ListaReceitas({ receitas }) {
  if (receitas.length === 0) return <p>Nenhuma receita encontrada. Tente outro nome ou categoria.</p>

  return (
    <section className="lista">
      {receitas.map((receita) => (
        <CardReceita key={receita.id} receita={receita} />
      ))}
    </section>
  )
}
