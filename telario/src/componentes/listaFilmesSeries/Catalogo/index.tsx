import { useEffect, useState } from "react"
import type { Filme, Serie } from "../../../modelo/tipos"
import Grade from "../../Grade"
import CardTitulo from "../CardTitulo"
import BotaoEnviar from "../../BotaoEnviar"
import { listarTitulos } from "../../../servicos/tmdb"

const Catalogo = ({ tituloBuscado }: { tituloBuscado: string }) => {
  const [filmes, setFilmes] = useState<Filme[]>([])
  const [series, setSeries] = useState<Serie[]>([])

  useEffect(() => {
    listarTitulos<Filme>("movie", tituloBuscado).then(setFilmes)
    listarTitulos<Serie>("tv", tituloBuscado).then(setSeries)
  }, [tituloBuscado])

  return (
    <div className="">
      <Grade
        card={filmes.map((filme) => (
          <CardTitulo key={filme.id} filme={filme} acao={<BotaoEnviar filme={filme} />}/>
        ))}
      />

      <Grade
        card={series.map((serie) => (
          <CardTitulo key={serie.id} serie={serie} acao={<BotaoEnviar serie={serie} />}/>
        ))}
      />
    </div>
  )
}
export default Catalogo