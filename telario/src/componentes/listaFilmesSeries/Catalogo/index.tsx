import axios from "axios"
import { useEffect, useState } from "react"
import type { Filme, Serie } from "../../../modelo/tipos"
import Grade from "../../Grade"
import CardTitulo from "../CardTitulo"
import BotaoEnviar from "../../BotaoEnviar"

const Catalogo = ({ tituloBuscado }: { tituloBuscado: string }) => {
  const [filmes, setFilmes] = useState<Filme[]>([])
  const [series, setSeries] = useState<Serie[]>([])
  const getTitulos = <T extends Filme | Serie>(
    tipo: "movie" | "tv",
    setTitulos: (titulos: T[]) => void
  ) => {
    const endereco = tituloBuscado
      ? `https://api.themoviedb.org/3/search/${tipo}`
      : `https://api.themoviedb.org/3/${tipo}/popular`

    axios
      .get<{ results: T[] }>(endereco, {
        params: {
          api_key: import.meta.env.VITE_TMDB_API_KEY,
          language: "pt-BR",
          query: tituloBuscado,
        }
      })
      .then((resposta) => {
        setTitulos(resposta.data.results)
      })
  }

  useEffect(() => {
    getTitulos<Filme>("movie", setFilmes)
    getTitulos<Serie>("tv", setSeries)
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