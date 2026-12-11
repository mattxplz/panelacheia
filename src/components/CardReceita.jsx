import { useState } from 'react'

export default function CardReceita({ receita }) {
  const [aberto, setAberto] = useState(false)

  return (
    <article>
      <span className="emoji">{receita.emoji}</span>
      <h2>{receita.nome}</h2>
      <p>{receita.categoria}, {receita.tempo} minutos</p>
      <button onClick={() => setAberto(!aberto)}>
        {aberto ? 'Fechar receita' : 'Ver receita'}
      </button>
      {aberto && (
        <div>
          <ul>
            {receita.ingredientes.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p>{receita.preparo}</p>
        </div>
      )}
    </article>
  )
}
