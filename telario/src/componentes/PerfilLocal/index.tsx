import { useState } from "react"
import { listaStatus, type Filme, type Serie } from "../../modelo/tipos"
import { listarSalvos } from "../../servicos/armazenamento"
import Coluna from "../Coluna"

const PerfilLocal = () => {
  const [filmes, setFilmes] = useState(() => listarSalvos<Filme>("filmes"))
  const [series, setSeries] = useState(() => listarSalvos<Serie>("series"))

  const atualizarListas = () => {
    setFilmes(listarSalvos<Filme>("filmes"))
    setSeries(listarSalvos<Serie>("series"))
  }

  return (
    <main className="p-2 m-2">
      <h3>Perfil</h3>

      <div className="row">
        {listaStatus.map((status) => (
          <Coluna
            key={status}
            tamanho={4}
            titulo={status}
            filmes={filmes}
            series={series}
            aoRemover={atualizarListas}
          />
        ))}
      </div>
    </main>
  )
}

export default PerfilLocal